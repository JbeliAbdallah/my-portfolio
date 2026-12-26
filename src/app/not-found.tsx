import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-start justify-center px-5 sm:px-8">
      <h1 className="text-5xl font-extrabold tracking-tight">Page not found</h1>
      <p className="mt-4 text-lg text-muted">
        This address does not exist on the site.
      </p>
      <Link href="/" className="button-primary mt-8">
        Go to the portfolio
      </Link>
    </main>
  );
}
