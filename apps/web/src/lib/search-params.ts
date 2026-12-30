export type JobsSearchParams = Promise<{
  tech?: string | string[];
  city?: string | string[];
  minSalary?: string | string[];
}>;

/** ?tech=react&tech=java daje tablicę, bierzemy wtedy pierwszą wartość. */
export function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}
