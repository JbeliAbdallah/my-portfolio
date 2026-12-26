import { login } from "./actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <form action={login} className="mx-auto grid max-w-sm gap-4 p-6">
      <h1 className="text-3xl font-bold">Sign in</h1>
      {error && <p role="alert">The email or password is wrong.</p>}
      <input name="email" type="email" aria-label="Email" required />
      <input name="password" type="password" aria-label="Password" required />
      <button>Sign in</button>
    </form>
  );
}
