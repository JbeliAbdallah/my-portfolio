"use client";

import { useEffect, useState } from "react";
import {
  MAX_UPLOAD_MB,
  uploadKinds,
  type UploadKind,
} from "@/lib/upload-rules";

type FileFieldProps = {
  label: string;
  name: string;
  kind?: UploadKind;
  current?: string | null;
  hint?: string;
};

/** Picks a file, shows the current or new one, and can remove it. */
export default function FileField({
  label,
  name,
  kind = "image",
  current,
  hint,
}: FileFieldProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [removed, setRemoved] = useState(false);
  const [problem, setProblem] = useState("");

  useEffect(() => {
    if (preview) return () => URL.revokeObjectURL(preview);
  }, [preview]);

  const shown = preview ?? (removed ? null : current);

  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-semibold">
        {label}
        <span className="font-normal text-muted"> (optional)</span>
      </label>

      {shown &&
        (kind === "image" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={shown}
            alt={preview ? "New picture" : "Current picture"}
            className="mb-3 max-h-44 max-w-full rounded-lg border border-line bg-night object-contain"
          />
        ) : (
          <a
            href={shown}
            target="_blank"
            rel="noreferrer"
            className="text-link mb-1"
          >
            {preview ? "Open the new file" : "Open the current file"}
          </a>
        ))}

      <input
        id={name}
        name={name}
        type="file"
        accept={uploadKinds[kind].accept}
        aria-describedby={`${name}-hint`}
        onChange={(event) => {
          const input = event.currentTarget;
          const file = input.files?.[0];
          const tooLarge =
            file && file.size > MAX_UPLOAD_MB * 1024 * 1024
              ? `This file is too large. The limit is ${MAX_UPLOAD_MB} MB.`
              : "";

          input.setCustomValidity(tooLarge);
          setProblem(tooLarge);
          setPreview(file && !tooLarge ? URL.createObjectURL(file) : null);
        }}
        className="field file:mr-4 file:rounded-md file:border-0 file:bg-map file:px-3 file:py-1.5 file:font-semibold file:text-ink"
      />

      <p
        id={`${name}-hint`}
        className={`mt-1.5 text-sm ${problem ? "font-medium text-danger" : "text-muted"}`}
      >
        {problem ||
          `${hint ? `${hint} ` : ""}${kind === "pdf" ? "PDF" : "Picture"}, up to ${MAX_UPLOAD_MB} MB.`}
      </p>

      {current && !preview && (
        <label className="flex min-h-11 w-fit cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            name={`remove-${name}`}
            checked={removed}
            onChange={(event) => setRemoved(event.target.checked)}
            className="h-5 w-5 accent-teal"
          />
          Remove it when I save
        </label>
      )}
    </div>
  );
}
