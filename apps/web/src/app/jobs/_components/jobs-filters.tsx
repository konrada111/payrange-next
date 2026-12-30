import { Input } from "@/components/input";
import { Select } from "@/components/select";
import { getCities, getTechnologies } from "@/lib/api";
import { firstValue, type JobsSearchParams } from "@/lib/search-params";
import Form from "next/form";

export async function JobsFilters({ searchParams }: { searchParams: JobsSearchParams }) {
  const { tech, city, minSalary } = await searchParams;

  const [cities, technologies] = await Promise.all([getCities(), getTechnologies()]);

  return (
    <Form action="/jobs" className="my-6 grid gap-3 sm:flex sm:items-end">
      <label className="grid gap-1 text-sm text-muted sm:flex-1">
        Technology
        <Select name="tech" defaultValue={firstValue(tech) ?? ""}>
          <option value="">All</option>
          {technologies.map((technology) => (
            <option key={technology.slug} value={technology.slug}>
              {technology.name}
            </option>
          ))}
        </Select>
      </label>
      <label className="grid gap-1 text-sm text-muted sm:flex-1">
        City
        <Select name="city" defaultValue={firstValue(city) ?? ""}>
          <option value="">All</option>
          {cities.map((city) => (
            <option key={city.slug} value={city.slug}>
              {city.name}
            </option>
          ))}
        </Select>
      </label>
      <label className="grid gap-1 text-sm text-muted sm:flex-1">
        Min salary (PLN)
        <Input
          type="number"
          name="minSalary"
          min={0}
          placeholder="e.g. 15000"
          defaultValue={firstValue(minSalary) ?? ""}
        />
      </label>

      <button
        type="submit"
        className="h-10 rounded-md bg-accent px-5 text-sm font-semibold text-background hover:opacity-90"
      >
        Show jobs
      </button>
    </Form>
  );
}
