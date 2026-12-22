// Tymczasowe API portalu. W drugiej części kursu zastąpisz je aplikacją w NestJS.
// Bez zależności. Dane żyją w pamięci i znikają po restarcie.
import { createServer } from "node:http";
import { cities, companies, jobs, seniorities, technologies } from "./data.mjs";

const PORT = Number(process.env.PORT ?? 4000);
const DELAY = Number(process.env.API_DELAY ?? 400); // sztuczne opóźnienie, żeby było widać streaming i cache
const API_KEY = process.env.API_KEY ?? "dev-employer-key";
const WEBHOOK_URL = process.env.WEBHOOK_URL ?? "http://localhost:3000/api/revalidate";
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET ?? "dev-webhook-secret";

const hits = {};
const applications = [];
const isActive = (j) => new Date(j.expiresAt) > new Date();
const summary = ({ description, ...job }) => job;

class HttpError extends Error {
  constructor(status, message, errors) {
    super(message);
    this.status = status;
    this.errors = errors;
  }
}

function positive(value, fallback, max = Infinity) {
  const n = Number(value ?? fallback);
  if (!Number.isInteger(n) || n < 1)
    throw new HttpError(400, "page and perPage must be whole numbers greater than 0");
  return Math.min(n, max);
}

function listJobs(q) {
  const page = positive(q.get("page"), 1);
  const perPage = positive(q.get("perPage"), 20, 1000);
  const text = q.get("q")?.toLowerCase();
  let items = jobs.filter(
    (j) =>
      isActive(j) &&
      (!q.get("tech") || j.technology.slug === q.get("tech")) &&
      (!q.get("city") || j.city.slug === q.get("city")) &&
      (!q.get("company") || j.company.slug === q.get("company")) &&
      (!q.get("seniority") || j.seniority === q.get("seniority")) &&
      (!q.get("minSalary") || j.salaryMax >= Number(q.get("minSalary"))) &&
      (!text || `${j.title} ${j.company.name}`.toLowerCase().includes(text)),
  );
  items = items.sort(
    q.get("sort") === "salary"
      ? (a, b) => b.salaryMax - a.salaryMax || b.id - a.id
      : (a, b) => b.publishedAt.localeCompare(a.publishedAt) || b.id - a.id,
  );
  const total = items.length;
  return {
    items: items.slice((page - 1) * perPage, page * perPage).map(summary),
    total,
    page,
    perPage,
    pageCount: Math.ceil(total / perPage),
  };
}

function findJob(slug) {
  const job = jobs.find((j) => j.slug === slug);
  if (!job) throw new HttpError(404, "Job not found");
  return job;
}

const withCounts = (list, key) =>
  list.map((x) => ({
    ...x,
    jobCount: jobs.filter((j) => isActive(j) && j[key].slug === x.slug).length,
  }));

async function notifyWeb(payload) {
  try {
    const res = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "content-type": "application/json", "x-webhook-secret": WEBHOOK_SECRET },
      body: JSON.stringify(payload),
    });
    console.log(`  webhook -> ${res.status}`);
  } catch {
    console.log("  webhook -> brak odpowiedzi");
  }
}

const routes = [
  ["GET", /^\/jobs$/, (_, { q }) => listJobs(q)],
  ["GET", /^\/jobs\/([^/]+)$/, ([slug]) => findJob(slug)],
  [
    "GET",
    /^\/jobs\/([^/]+)\/stats$/,
    ([slug]) => {
      const job = findJob(slug);
      return {
        applications: ((job.id * 7) % 40) + applications.filter((a) => a.jobSlug === slug).length,
        generatedAt: new Date().toISOString(),
      };
    },
  ],
  [
    "PATCH",
    /^\/jobs\/([^/]+)$/,
    async ([slug], { body, req }) => {
      if (req.headers["x-api-key"] !== API_KEY) throw new HttpError(401, "Invalid API key");
      const job = findJob(slug);
      for (const key of ["title", "salaryMin", "salaryMax", "description", "expiresAt"])
        if (key in body) job[key] = body[key];
      job.updatedAt = new Date().toISOString();
      await notifyWeb({ type: "job.updated", slug });
      return job;
    },
  ],
  [
    "POST",
    /^\/applications$/,
    (_, { body }) => {
      const errors = {};
      if (!body.name || body.name.trim().length < 2) errors.name = "Enter your full name";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(body.email ?? ""))
        errors.email = "Enter a valid email address";
      if (!body.message || body.message.trim().length < 20)
        errors.message = "Write at least 20 characters";
      if (Object.keys(errors).length)
        throw new HttpError(422, "Please correct the errors below", errors);
      const job = findJob(body.jobSlug);
      if (!isActive(job)) throw new HttpError(410, "This job has expired");
      if (applications.some((a) => a.jobSlug === body.jobSlug && a.email === body.email))
        throw new HttpError(409, "You have already applied for this job");
      const application = {
        id: applications.length + 1,
        jobSlug: body.jobSlug,
        name: body.name,
        email: body.email,
        message: body.message,
      };
      applications.push(application);
      return { id: application.id };
    },
    201,
  ],
  ["GET", /^\/technologies$/, () => withCounts(technologies, "technology")],
  ["GET", /^\/cities$/, () => withCounts(cities, "city")],
  ["GET", /^\/companies$/, () => withCounts(companies, "company")],
  // Kombinacje technologia x miasto razem z liczbą aktywnych ofert
  [
    "GET",
    /^\/landing-pages$/,
    () =>
      technologies.flatMap((t) =>
        cities.map((c) => ({
          tech: t.slug,
          city: c.slug,
          jobCount: jobs.filter(
            (j) => isActive(j) && j.technology.slug === t.slug && j.city.slug === c.slug,
          ).length,
        })),
      ),
  ],
  ["GET", /^\/seniorities$/, () => seniorities],
];

createServer(async (req, res) => {
  const send = (status, data) => {
    res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(data));
  };
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/__hits") return send(200, hits); // licznik zapytań do API
  try {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    let body = {};
    if (chunks.length)
      try {
        body = JSON.parse(Buffer.concat(chunks));
      } catch {
        throw new HttpError(400, "Invalid JSON");
      }
    await new Promise((r) => setTimeout(r, DELAY));
    for (const [method, pattern, handler, status = 200] of routes) {
      const match = req.method === method && url.pathname.match(pattern);
      if (!match) continue;
      const key = `${method} ${url.pathname}`;
      hits[key] = (hits[key] ?? 0) + 1;
      console.log(
        `${new Date().toLocaleTimeString("pl-PL")} ${method} ${url.pathname}${url.search} (#${hits[key]})`,
      );
      return send(
        status,
        await handler(match.slice(1).map(decodeURIComponent), { q: url.searchParams, body, req }),
      );
    }
    throw new HttpError(404, "Endpoint not found");
  } catch (e) {
    if (!e.status) console.error(e);
    send(e.status ?? 500, { message: e.status ? e.message : "Server error", errors: e.errors });
  }
}).listen(PORT, () =>
  console.log(
    `API działa na http://localhost:${PORT} (${jobs.filter(isActive).length} aktywnych ofert, opóźnienie ${DELAY} ms)`,
  ),
);
