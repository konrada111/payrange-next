import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <h1 className="text-3xl font-bold">IT jobs with salaries up front</h1>
      <Link href="/jobs" />
    </>
  );
}
