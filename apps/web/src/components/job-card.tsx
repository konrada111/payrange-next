import Link from "next/link";
import type { Route } from "next";
import { contractLabel, formatDate, formatSalary, workModeLabel } from "@/lib/format";
import type { JobSummary } from "@/lib/types";

function SalaryRange({ min, max }: { min: number; max: number }) {
  const pct = (v: number) => `${Math.min(100, (v / 35000) * 100)}%`;
  return (
    <div aria-hidden className="relative mt-2 h-1.5 w-full rounded-full bg-line">
      <div
        className="absolute h-full rounded-full bg-accent"
        style={{ left: pct(min), right: `calc(100% - ${pct(max)})` }}
      />
    </div>
  );
}

export function JobCard({ job }: { job: JobSummary }) {
  return (
    <article className="grid gap-4 border-b border-line py-5 sm:grid-cols-[1fr_13rem] sm:items-center">
      <div>
        <h2 className="text-lg font-semibold">
          <Link href={`/jobs/${job.slug}` as Route} className="hover:text-accent hover:underline">
            {job.title}
          </Link>
        </h2>
        <p className="mt-1 text-sm text-muted">
          {job.company.name}, {job.city.name}. {workModeLabel[job.workMode]},{" "}
          {contractLabel[job.contract]}
        </p>
        <p className="mt-1 text-sm text-muted">Posted {formatDate(job.publishedAt)}</p>
      </div>
      <div>
        <p className="font-semibold tabular-nums">{formatSalary(job)}</p>
        <SalaryRange min={job.salaryMin} max={job.salaryMax} />
      </div>
    </article>
  );
}
