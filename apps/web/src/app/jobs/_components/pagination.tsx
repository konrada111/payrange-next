import Link from "next/link";
import { Fragment } from "react";

type Props = {
  page: number;
  pageCount: number;
  filters: { tech?: string; city?: string; minSalary?: string };
};

const linkClass =
  "flex h-10 min-w-10 items-center justify-center rounded-md border border-line px-2 hover:border-accent hover:text-accent";

export function Pagination({ page, pageCount, filters }: Props) {
  if (pageCount <= 1) return null;

  const numbers = Array.from({ length: pageCount }, (_, i) => i + 1).filter(
    (number) => number === 1 || number === pageCount || Math.abs(number - page) <= 1,
  );

  function pageHref(target: number) {
    const query = new URLSearchParams();

    if (target !== 1) {
      query.set("page", String(target));
    }

    for (const [key, value] of Object.entries(filters)) {
      if (value) {
        query.set(key, value);
      }
    }

    return { pathname: "/jobs", query: query.toString() } as const;
  }

  return (
    <nav
      aria-label="Pagination"
      className="mt-8 flex flex-wrap items-center justify-center gap-1 text-sm sm:gap-2 tabular-nums"
    >
      {page > 1 && page <= pageCount && (
        <Link href={pageHref(page - 1)} aria-label="Previous page" className={linkClass}>
          <span className="sm:hidden">←</span>
          <span className="hidden sm:inline sm:px-1">Previous</span>
        </Link>
      )}
      {numbers.map((number, i) => (
        <Fragment key={number}>
          {i > 0 && number - numbers[i - 1] > 1 && <span className="text-muted">…</span>}
          {number === page ? (
            <span
              aria-current="page"
              className="flex h-10 min-w-10 items-center justify-center rounded-md bg-accent px-2 font-semibold text-background"
            >
              {number}
            </span>
          ) : (
            <Link href={pageHref(number)} aria-label={`Page ${number}`} className={linkClass}>
              {number}
            </Link>
          )}
        </Fragment>
      ))}
      {page < pageCount && (
        <Link href={pageHref(page + 1)} aria-label="Next page" className={linkClass}>
          <span className="sm:hidden">→</span>
          <span className="hidden sm:inline sm:px-1">Next</span>
        </Link>
      )}
    </nav>
  );
}
