import type { JobSummary } from "./types";

const number = new Intl.NumberFormat("en-GB");

export const formatSalary = (job: Pick<JobSummary, "salaryMin" | "salaryMax">) =>
  `PLN ${number.format(job.salaryMin)}–${number.format(job.salaryMax)}`;

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).format(
    new Date(iso),
  );

export const workModeLabel = { remote: "Remote", hybrid: "Hybrid", office: "On-site" } as const;
export const contractLabel = { b2b: "B2B", employment: "Employment contract" } as const;

/** 1 job, 2 jobs */
export const pluralJobs = (n: number) => `${number.format(n)} ${n === 1 ? "job" : "jobs"}`;
