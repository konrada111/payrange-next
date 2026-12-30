import { JobListSkeleton } from "@/components/job-list-skeleton";
import { Suspense } from "react";
import { JobsList } from "./_components/jobs-list";
import { JobsFilters } from "./_components/jobs-filters";
import { JobsFiltersSkeleton } from "./_components/jobs-filters-skeleton";
import type { JobsSearchParams } from "@/lib/search-params";

type Props = {
  searchParams: JobsSearchParams;
};

export default function JobsPage({ searchParams }: Props) {
  return (
    <>
      <h1 className="text-3xl font-bold">Jobs list</h1>
      <Suspense fallback={<JobsFiltersSkeleton />}>
        <JobsFilters searchParams={searchParams} />
      </Suspense>
      <Suspense fallback={<JobListSkeleton />}>
        <JobsList searchParams={searchParams} />
      </Suspense>
    </>
  );
}
