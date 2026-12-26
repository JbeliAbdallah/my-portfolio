import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { ZodType } from "zod";
import { requireAdmin } from "@/lib/auth";
import { UploadError } from "@/lib/upload";
import { validate } from "@/lib/validation/validate";

/** What a form shows after it was sent and something was wrong. */
export type FormState = { error?: string; field?: string };

export type FormAction = (
  state: FormState,
  form: FormData,
) => Promise<FormState>;

const databaseErrors: Record<string, string> = {
  P2002: "This short name is already used. Choose another one.",
  P2025: "This entry no longer exists. It may have been deleted.",
};

function explain(error: unknown) {
  if (error instanceof UploadError) return error.message;

  const code = (error as { code?: string } | null)?.code ?? "";

  if (!databaseErrors[code]) console.error("Admin action failed", error);

  return databaseErrors[code] ?? "Something went wrong. Please try again.";
}

/**
 * The steps every admin form shares: check the login, check the values,
 * save them, then go back to a page with a confirmation.
 */
export async function save<T>(options: {
  schema: ZodType<T>;
  values: unknown;
  write: (data: T) => Promise<unknown>;
  returnTo: string;
  notice: "created" | "updated" | "saved";
}): Promise<FormState> {
  await requireAdmin();

  const result = await validate(options.schema, options.values);

  if (!result.success) {
    return { error: result.error, field: result.field };
  }

  try {
    await options.write(result.data);
  } catch (error) {
    return { error: explain(error) };
  }

  revalidatePath("/", "layout");
  redirect(`${options.returnTo}?notice=${options.notice}`);
}

/** Checks the login, deletes one entry, then goes back to its list. */
export async function remove(
  deleteEntry: () => Promise<unknown>,
  returnTo: string,
) {
  await requireAdmin();

  let notice = "deleted";

  try {
    await deleteEntry();
  } catch (error) {
    explain(error);
    notice = "failed";
  }

  revalidatePath("/", "layout");
  redirect(`${returnTo}?notice=${notice}`);
}
