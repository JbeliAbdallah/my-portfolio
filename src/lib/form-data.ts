// Small helpers that read one value from a submitted form.

export const text = (form: FormData, name: string) =>
  String(form.get(name) ?? "");

export const checked = (form: FormData, name: string) =>
  form.get(name) === "on";

export const number = (form: FormData, name: string) =>
  Number(text(form, name) || 0);

/** A date from an <input type="date">, or null when it is empty. */
export function date(form: FormData, name: string) {
  const value = text(form, name).trim();

  return value ? new Date(value) : null;
}

export const list = (form: FormData, name: string) =>
  text(form, name)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
