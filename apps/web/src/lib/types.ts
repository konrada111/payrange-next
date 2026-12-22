export type Seniority = "junior" | "mid" | "senior";
export type Ref = { slug: string; name: string };

export type JobSummary = {
  id: number;
  slug: string;
  title: string;
  company: Ref;
  city: Ref;
  technology: Ref;
  otherTechnologies: Ref[];
  seniority: Seniority;
  workMode: "remote" | "hybrid" | "office";
  contract: "b2b" | "employment";
  salaryMin: number;
  salaryMax: number;
  currency: "PLN";
  publishedAt: string;
  updatedAt: string;
  expiresAt: string;
};

export type Job = JobSummary & { description: string };

export type JobList = {
  items: JobSummary[];
  total: number;
  page: number;
  perPage: number;
  pageCount: number;
};

export type JobFilters = {
  tech?: string;
  city?: string;
  company?: string;
  seniority?: string;
  minSalary?: string;
  q?: string;
  sort?: string;
  page?: string;
  perPage?: string;
};

export type JobStats = { applications: number; generatedAt: string };
export type Technology = Ref & { jobCount: number };
export type City = Ref & { region: string; jobCount: number };
export type LandingPage = { tech: string; city: string; jobCount: number };
