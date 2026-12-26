"use client";

import { startTransition, useActionState, useState } from "react";
import { login } from "./actions";

export default function LoginForm() {
  const [state, send, pending] = useActionState(login, {});
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => send(data));
      }}
      className="mt-8 space-y-5"
    >
      <div role="alert" className="empty:hidden">
        {state.error && (
          <p className="rounded-lg border border-danger p-4 font-medium text-danger">
            {state.error}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block font-semibold">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          className="field"
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor="password" className="font-semibold">
            Password
          </label>
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-pressed={showPassword}
            className="font-medium text-teal underline underline-offset-4"
          >
            {showPassword ? "Hide" : "Show"} password
          </button>
        </div>
        <input
          id="password"
          name="password"
          type={showPassword ? "text" : "password"}
          required
          autoComplete="current-password"
          className="field"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="button-primary w-full justify-center disabled:opacity-60"
      >
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
