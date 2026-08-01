"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/auth";

export async function login(formData: FormData) {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();

  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    redirect("/admin/login?error=Please enter your email and password.");
  }

  const admin = await prisma.admin.findUnique({
    where: { email },
  });

  if (!admin) {
    redirect("/admin/login?error=Invalid email or password.");
  }

  const passwordIsValid = await bcrypt.compare(password, admin.passwordHash);

  if (!passwordIsValid) {
    redirect("/admin/login?error=Invalid email or password.");
  }
  await createSession({
    adminId: admin.id,
    email: admin.email,
  });

  redirect("/admin");
}
