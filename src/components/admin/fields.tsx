import type { ComponentProps, ReactNode } from "react";

type Common = { label: string; name: string; hint?: ReactNode };

function FieldShell({
  label,
  name,
  hint,
  optional,
  children,
}: Common & { optional: boolean; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-semibold">
        {label}
        {optional && (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {children}
      {hint && (
        <p id={`${name}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

const describedBy = ({ name, hint }: Common) =>
  hint ? `${name}-hint` : undefined;

export function TextField({
  label,
  hint,
  ...input
}: Common & ComponentProps<"input"> & { name: string }) {
  return (
    <FieldShell
      label={label}
      name={input.name}
      hint={hint}
      optional={!input.required}
    >
      <input
        id={input.name}
        aria-describedby={describedBy({ label, name: input.name, hint })}
        {...input}
        className="field"
      />
    </FieldShell>
  );
}

export function TextArea({
  label,
  hint,
  ...input
}: Common & ComponentProps<"textarea"> & { name: string }) {
  return (
    <FieldShell
      label={label}
      name={input.name}
      hint={hint}
      optional={!input.required}
    >
      <textarea
        id={input.name}
        rows={6}
        aria-describedby={describedBy({ label, name: input.name, hint })}
        {...input}
        className="field"
      />
    </FieldShell>
  );
}

export function SelectField({
  label,
  hint,
  options,
  ...input
}: Common &
  ComponentProps<"select"> & {
    name: string;
    options: { value: string; label: string }[];
  }) {
  return (
    <FieldShell
      label={label}
      name={input.name}
      hint={hint}
      optional={!input.required}
    >
      <select
        id={input.name}
        aria-describedby={describedBy({ label, name: input.name, hint })}
        {...input}
        className="field"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

export function Checkbox({
  label,
  name,
  hint,
  defaultChecked,
}: Common & { defaultChecked?: boolean }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="mt-0.5 h-5 w-5 shrink-0 accent-teal"
      />
      <span>
        <span className="font-semibold">{label}</span>
        {hint && <span className="block text-sm text-muted">{hint}</span>}
      </span>
    </label>
  );
}

export function DisplayOrder({ defaultValue = 0 }: { defaultValue?: number }) {
  return (
    <TextField
      label="Display order"
      name="order"
      type="number"
      min={0}
      max={9999}
      required
      defaultValue={defaultValue}
      hint="Lower numbers are shown first."
    />
  );
}

/** The value an <input type="date"> expects. */
export const dateValue = (date: Date | null | undefined) =>
  date?.toISOString().slice(0, 10) ?? "";
