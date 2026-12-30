import { JobCard } from "@/components/job-card";
import { getJobs } from "@/lib/api";
import { firstValue, JobsSearchParams } from "@/lib/search-params";

type Props = {
  searchParams: JobsSearchParams;
};

export async function JobsList({ searchParams }: Props) {
  const { tech, minSalary, city } = await searchParams;

  const jobsList = await getJobs({
    tech: firstValue(tech),
    minSalary: firstValue(minSalary),
    city: firstValue(city),
  });

  return (
    <>
      {jobsList.items.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </>
  );
}
