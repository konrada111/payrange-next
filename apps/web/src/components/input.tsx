import type { ComponentProps } from "react";

/** Wygląda jak Select. Strzałki przeglądarki przy type="number" są ukryte. */
export function Input(props: Omit<ComponentProps<"input">, "className">) {
  return (
    <input
      {...props}
      className="h-10 w-full [appearance:textfield] rounded-md border border-line bg-background px-3 text-foreground placeholder:text-muted [&::-webkit-inner-spin-button]:appearance-none"
    />
  );
}
