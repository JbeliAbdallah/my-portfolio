"use client";

import { useRef } from "react";
import { useFormStatus } from "react-dom";

type DeleteButtonProps = {
  /** What is being deleted, for example the project title. */
  name: string;
  action: () => Promise<void>;
};

export default function DeleteButton({ name, action }: DeleteButtonProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={`Delete ${name}`}
        className="button-danger"
      >
        Delete
      </button>

      <dialog
        ref={dialog}
        aria-label={`Delete ${name}?`}
        className="m-auto w-[min(28rem,calc(100vw-2rem))] rounded-2xl border border-line bg-surface p-6 text-ink backdrop:bg-black/60"
      >
        <h2 className="text-xl font-bold break-words">Delete “{name}”?</h2>
        <p className="mt-2 text-muted">
          It will be removed from your portfolio. You cannot undo this.
        </p>
        <form action={action} className="mt-6 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="button-secondary"
          >
            Keep it
          </button>
          <ConfirmButton />
        </form>
      </dialog>
    </>
  );
}

function ConfirmButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} className="button-danger">
      {pending ? "Deleting..." : "Yes, delete"}
    </button>
  );
}
