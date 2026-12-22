/** Ma wysokość zbliżoną do prawdziwej listy, dzięki czemu podmiana nie przesuwa strony (CLS). */
export function JobListSkeleton({ rows = 20 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Loading jobs">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="h-[7.25rem] border-b border-line py-5">
          <div className="h-5 w-2/3 animate-pulse rounded bg-line" />
          <div className="mt-3 h-4 w-1/3 animate-pulse rounded bg-line" />
        </div>
      ))}
    </div>
  );
}
