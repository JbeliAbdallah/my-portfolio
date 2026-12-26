"use client";

import Link from "next/link";
import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import type { FormAction } from "@/lib/admin-actions";

type AdminFormProps = {
  action: FormAction;
  submitLabel: string;
  cancelHref?: string;
  children: ReactNode;
};

/**
 * Sends a form and shows the first problem. The form is sent by hand instead
 * of with <form action>, because React would empty the fields afterwards and
 * the admin would have to type everything again after a mistake.
 */
export default function AdminForm({
  action,
  submitLabel,
  cancelHref,
  children,
}: AdminFormProps) {
  const [state, send, pending] = useActionState(action, {});
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!state.error) return;

    const field = state.field
      ? form.current?.elements.namedItem(state.field)
      : null;

    if (field instanceof HTMLElement) field.focus();
    else form.current?.scrollIntoView({ block: "start" });
  }, [state]);

  return (
    <form
      ref={form}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => send(data));
      }}
      className="max-w-3xl scroll-mt-24 space-y-6 rounded-2xl border border-line bg-surface p-5 sm:p-8"
    >
      <div role="alert" className="empty:hidden">
        {state.error && (
          <p className="rounded-lg border border-danger p-4 font-medium text-danger">
            {state.error}
          </p>
        )}
      </div>

      {children}

      <div className="flex flex-wrap gap-3 border-t border-line pt-6">
        <button
          type="submit"
          disabled={pending}
          className="button-primary disabled:opacity-60"
        >
          {pending ? "Saving..." : submitLabel}
        </button>
        {cancelHref && (
          <Link href={cancelHref} className="button-secondary">
            Cancel
          </Link>
        )}
      </div>
    </form>
  );
}
