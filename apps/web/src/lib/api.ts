import type { City, Job, JobFilters, JobList, JobStats, LandingPage, Technology } from "./types";

const API_URL = process.env.API_URL ?? "http://localhost:4000";

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`API ${res.status}: ${path}`);
  return res.json();
}

export async function getJobs(filters: JobFilters = {}): Promise<JobList> {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) if (value) query.set(key, value);
  return get(`/jobs?${query}`);
}

/** Zwraca null, gdy oferta nie istnieje. Wygasłe oferty API nadal zwraca (sprawdź expiresAt). */
export async function getJob(slug: string): Promise<Job | null> {
  const res = await fetch(`${API_URL}/jobs/${encodeURIComponent(slug)}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API ${res.status}: /jobs/${slug}`);
  return res.json();
}

export async function getJobStats(slug: string): Promise<JobStats> {
  return get(`/jobs/${encodeURIComponent(slug)}/stats`);
}

export async function getTechnologies(): Promise<Technology[]> {
  return get("/technologies");
}

export async function getCities(): Promise<City[]> {
  return get("/cities");
}

export async function getLandingPages(): Promise<LandingPage[]> {
  return get("/landing-pages");
}
