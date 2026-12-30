/** Ma te same wymiary co JobsFilters, dzięki czemu lista pod spodem nie skacze (CLS). */
export function JobsFiltersSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading filters"
      className="my-6 grid animate-pulse gap-3 sm:flex sm:items-end"
    >
      {["tech", "city", "minSalary"].map((field) => (
        <div key={field} className="grid gap-1 sm:flex-1">
          <div className="flex h-5 items-center">
            <div className="h-3 w-20 rounded bg-line" />
          </div>
          <div className="h-10 rounded-md bg-line" />
        </div>
      ))}
      <div className="h-10 rounded-md bg-line sm:w-27" />
    </div>
  );
}
