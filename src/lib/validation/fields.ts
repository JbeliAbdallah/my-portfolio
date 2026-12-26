import { z } from "zod";

// Building blocks shared by every form. Each one has a message a person can
// act on, because the first problem found is shown above the form.

export const requiredText = (label: string, min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min, `${label} must have at least ${min} characters.`)
    .max(max, `${label} can have at most ${max} characters.`);

/** Optional text. An empty field is stored as null. */
export const optionalText = (label: string, max: number) =>
  z
    .string()
    .trim()
    .max(max, `${label} can have at most ${max} characters.`)
    .transform((value) => value || null);

const webAddress = (label: string) =>
  z.url({
    protocol: /^https?$/,
    error: `${label} must be a full link that starts with https://`,
  });

export const requiredUrl = (label: string) => webAddress(label);

export const optionalUrl = (label: string) =>
  z
    .union([webAddress(label), z.literal("")], {
      error: `${label} must be a full link that starts with https://`,
    })
    .transform((value) => value || null);

export const slug = z
  .string()
  .trim()
  .min(2, "The short name must have at least 2 characters.")
  .max(100, "The short name can have at most 100 characters.")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "The short name can only use small letters, numbers and hyphens.",
  );

export const displayOrder = z
  .number("Display order must be a number.")
  .int("Display order must be a whole number.")
  .min(0, "Display order cannot be below 0.")
  .max(9999, "Display order cannot be above 9999.");

export const optionalDate = (label: string) =>
  z.date(`${label} is not a valid date.`).nullable();

/** True when both dates are set and the end comes before the start. */
export const endsBeforeStart = (dates: {
  startDate: Date | null;
  endDate: Date | null;
}) =>
  Boolean(dates.startDate && dates.endDate && dates.endDate < dates.startDate);
