export type JobsSearchParams = Promise<{
  tech?: string | string[];
  city?: string | string[];
  minSalary?: string | string[];
  page?: string | string[];
}>;

/** ?tech=react&tech=java daje tablicę, bierzemy wtedy pierwszą wartość. */
export function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

/** Zły numer strony (?page=abc, ?page=-5) pomijamy, bo API odpowiada na niego błędem 400. */
export function pageValue(value: string | string[] | undefined) {
  const page = firstValue(value);
  return page && /^[1-9]\d{0,5}$/.test(page) ? page : undefined;
}
