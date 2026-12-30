import type { ComponentProps } from "react";

/** Natywny select z własną strzałką, bo odstępu systemowej nie da się ustawić w CSS. */
export function Select(props: Omit<ComponentProps<"select">, "className">) {
  return (
    <span className="relative block">
      <select
        {...props}
        className="h-10 w-full appearance-none rounded-md border border-line bg-background pr-10 pl-3 text-foreground"
      />
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2"
      >
        <path d="m4 6 4 4 4-4" />
      </svg>
    </span>
  );
}
