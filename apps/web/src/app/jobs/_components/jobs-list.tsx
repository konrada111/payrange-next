import { JobCard } from "@/components/job-card";
import { getJobs } from "@/lib/api";
import { firstValue, pageValue, type JobsSearchParams } from "@/lib/search-params";
import { Pagination } from "./pagination";

type Props = {
  searchParams: JobsSearchParams;
};

export async function JobsList({ searchParams }: Props) {
  const params = await searchParams;
  const filters = {
    tech: firstValue(params.tech),
    city: firstValue(params.city),
    minSalary: firstValue(params.minSalary),
  };

  const { items, page, pageCount } = await getJobs({ ...filters, page: pageValue(params.page) });

  return (
    <>
      {items.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
      <Pagination page={page} pageCount={pageCount} filters={filters} />
    </>
  );
}
