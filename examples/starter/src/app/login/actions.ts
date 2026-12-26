"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { createSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function login(form: FormData) {
  const email = String(form.get("email"));
  const password = String(form.get("password"));

  const admin = await prisma.admin.findUnique({ where: { email } });
  const correct =
    admin && (await bcrypt.compare(password, admin.passwordHash));

  if (!correct) redirect("/login?error=1");

  await createSession(admin.id);
  redirect("/admin");
}
