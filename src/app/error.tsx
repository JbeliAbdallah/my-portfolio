"use client";

import { useEffect } from "react";

/** Shown when a page of the website or the admin cannot load. */
export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      role="alert"
      className="mx-auto flex min-h-screen max-w-2xl flex-col items-start justify-center px-5 sm:px-8"
    >
      <h1 className="text-5xl font-extrabold tracking-tight">
        This page could not load
      </h1>
      <p className="mt-4 text-lg text-muted">
        Something is not answering right now. Wait a few seconds and try again.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="button-primary mt-8"
      >
        Try again
      </button>
    </main>
  );
}
