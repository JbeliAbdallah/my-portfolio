import Link from "next/link";

export default function AdminNotFound() {
  return (
    <>
      <h1 className="text-3xl font-bold">This entry does not exist</h1>
      <p className="mt-2 text-muted">It may have been deleted.</p>
      <Link href="/admin" className="button-primary mt-6">
        Go to the dashboard
      </Link>
    </>
  );
}
