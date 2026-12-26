"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { createSession } from "@/lib/auth";
import { text } from "@/lib/form-data";
import { prisma } from "@/lib/prisma";

// Compared when the email is unknown, so both cases take the same time and
// nobody can find out which addresses exist.
const UNKNOWN_USER_HASH = bcrypt.hashSync("no account uses this", 12);

export type LoginState = { error?: string };

export async function login(
  _state: LoginState,
  form: FormData,
): Promise<LoginState> {
  const email = text(form, "email").trim().toLowerCase();
  const password = text(form, "password");

  const admin = await prisma.admin.findUnique({ where: { email } });
  const isCorrect = await bcrypt.compare(
    password,
    admin?.passwordHash ?? UNKNOWN_USER_HASH,
  );

  if (!admin || !isCorrect) {
    return { error: "The email or password is wrong." };
  }

  await createSession({ adminId: admin.id, email: admin.email });
  redirect("/admin");
}
