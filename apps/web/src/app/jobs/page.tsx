import { JobCard } from "@/components/job-card";
import { JobListSkeleton } from "@/components/job-list-skeleton";
import { getJobs } from "@/lib/api";
import { Suspense } from "react";

async function JobsList() {
  const jobsList = await getJobs();
  return (
    <>
      {jobsList.items.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </>
  );
}

export default function JobsPage() {
  return (
    <>
      <h1>Jobs list</h1>
      <Suspense fallback={<JobListSkeleton />}>
        <JobsList />
      </Suspense>
    </>
  );
}
