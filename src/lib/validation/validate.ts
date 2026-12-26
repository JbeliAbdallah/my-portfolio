import type { ZodType } from "zod";

export type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; error: string; field?: string };

/** Checks the values and returns the first problem in plain words. */
export async function validate<T>(
  schema: ZodType<T>,
  values: unknown,
): Promise<ValidationResult<T>> {
  const result = await schema.safeParseAsync(values);

  if (result.success) {
    return { success: true, data: result.data };
  }

  const issue = result.error.issues[0];

  return {
    success: false,
    error: issue?.message ?? "Please check the form.",
    field: issue?.path[0]?.toString(),
  };
}
