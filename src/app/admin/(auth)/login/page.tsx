import { login } from "./actions";
import LoginButton from "@/components/ui/LoginButton";
import Input from "@/components/ui/Input";
type Props = {
  searchParams: Promise<{
    error?: string;
  }>;
};

export default async function AdminLoginPage({ searchParams }: Props) {
  const { error } = await searchParams;

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#06141B] px-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#3B82F620,transparent_60%)]" />

      <form
        action={login}
        className="relative w-full max-w-sm rounded-3xl border border-[#4A5C6A] bg-[#11212D]/95 p-10 shadow-2xl backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1"
      >
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-[#CCD0CF]">Welcome Back</h1>

          <p className="mt-2 text-sm text-[#9BA8AB]">
            Sign in to manage your portfolio.
          </p>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <div className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm text-[#CCD0CF]"
            >
              Email
            </label>

            <Input
              id="email"
              name="email"
              label="Email"
              type="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm text-[#CCD0CF]"
            >
              Password
            </label>

            <Input
              id="password"
              name="password"
              label="Password"
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>
        </div>

        <LoginButton />
      </form>
    </main>
  );
}
