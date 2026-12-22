// Deterministyczny generator danych: te same oferty przy każdym uruchomieniu,
// tylko daty przesuwają się względem dzisiejszego dnia.
let seed = 20261217;
const rnd = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const int = (min, max) => Math.floor(rnd() * (max - min + 1)) + min;
// Rozkład skośny: pierwsze elementy trafiają się częściej (jak w życiu: React > Elixir)
const skewed = (arr) => arr[Math.floor(rnd() ** 1.9 * arr.length)];

export const technologies = [
  ["react", "React"],
  ["typescript", "TypeScript"],
  ["java", "Java"],
  ["python", "Python"],
  ["nodejs", "Node.js"],
  ["nextjs", "Next.js"],
  ["nestjs", "NestJS"],
  ["csharp", "C#"],
  ["go", "Go"],
  ["angular", "Angular"],
  ["vue", "Vue.js"],
  ["php", "PHP"],
  ["kotlin", "Kotlin"],
  ["rust", "Rust"],
  ["elixir", "Elixir"],
  ["haskell", "Haskell"],
].map(([slug, name]) => ({ slug, name }));

export const cities = [
  ["warsaw", "Warsaw", "Mazowieckie"],
  ["krakow", "Kraków", "Małopolskie"],
  ["wroclaw", "Wrocław", "Dolnośląskie"],
  ["gdansk", "Gdańsk", "Pomorskie"],
  ["poznan", "Poznań", "Wielkopolskie"],
  ["lodz", "Łódź", "Łódzkie"],
  ["katowice", "Katowice", "Śląskie"],
  ["lublin", "Lublin", "Lubelskie"],
  ["rzeszow", "Rzeszów", "Podkarpackie"],
  ["bialystok", "Białystok", "Podlaskie"],
  ["torun", "Toruń", "Kujawsko-Pomorskie"],
  ["opole", "Opole", "Opolskie"],
].map(([slug, name, region]) => ({ slug, name, region }));

export const companies = [
  "Bajtownia",
  "Kod i Kawa",
  "Nordlys Systems",
  "Pikselarnia",
  "Zielony Serwer",
  "Fabryka Modułów",
  "Chmurnik",
  "Trzy Warstwy",
  "Datagórka",
  "Mostek Software",
  "Sowa Analytics",
  "Pętla Labs",
  "Kwadrat Digital",
  "Latarnia Tech",
  "Rój Robotics",
  "Szybki Zając Logistics",
  "Bursztyn Pay",
  "Halny Cloud",
].map((name, i) => ({
  slug: slugify(name),
  name,
  size: ["11-50", "51-200", "201-500", "500+"][i % 4],
  about: `${name} builds and runs its own products. We work in small teams, and technical decisions are made by the people who write the code.`,
}));

export const seniorities = ["junior", "mid", "senior"];
const bases = { junior: [6500, 9500], mid: [12000, 17000], senior: [19000, 27000] };
const roles = ["Developer", "Engineer", "Software Engineer", "Fullstack Developer"];
const DAY = 86_400_000;

export function slugify(s) {
  return s
    .toLowerCase()
    .replace(/ł/g, "l")
    .replace(/#/g, "sharp")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const today = new Date(new Date().toISOString().slice(0, 10)).getTime();

export const jobs = Array.from({ length: 1200 }, (_, i) => {
  const id = i + 1;
  const tech = skewed(technologies);
  const city = skewed(cities);
  const company = companies[int(0, companies.length - 1)];
  const seniority = seniorities[int(0, 2)];
  const [lo, hi] = bases[seniority];
  const salaryMin = lo + int(0, 8) * 500;
  const salaryMax = hi + int(0, 10) * 500;
  const age = int(0, 75);
  const publishedAt = today - age * DAY;
  const extras = [...new Set([skewed(technologies), skewed(technologies)])].filter(
    (t) => t.slug !== tech.slug,
  );
  const title = `${seniority[0].toUpperCase() + seniority.slice(1)} ${tech.name} ${roles[int(0, 3)]}`;
  return {
    id,
    slug: `${slugify(title)}-${slugify(company.name)}-${id}`,
    title,
    company: { slug: company.slug, name: company.name },
    city: { slug: city.slug, name: city.name },
    technology: tech,
    otherTechnologies: extras,
    seniority,
    workMode: ["remote", "hybrid", "office"][int(0, 2)],
    contract: ["b2b", "employment"][int(0, 1)],
    salaryMin,
    salaryMax,
    currency: "PLN",
    publishedAt: new Date(publishedAt).toISOString(),
    updatedAt: new Date(publishedAt + int(0, age) * DAY).toISOString(),
    expiresAt: new Date(publishedAt + 60 * DAY).toISOString(),
    description: [
      `${company.name} is hiring a ${title}. You will join a team of ${int(3, 9)} working on a product that customers in Poland and abroad use every day.`,
      `Your daily stack will be ${[tech, ...extras].map((t) => t.name).join(", ")}. We care about readable code, thorough code reviews and measuring results after release.`,
      `The hiring process is one technical interview and a meeting with the team. Every candidate hears back within ${int(3, 10)} days.`,
    ].join("\n\n"),
  };
});

// Celowo złośliwe dane: prawdziwe API też zwraca treści wpisane przez ludzi.
jobs[41].description += "\n\nSecurity test: </script><script>alert('xss')</script>";
