"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const projectSchema = z.object({
  title: z.string().trim().min(2),
  description: z.string().trim().min(10),
});

export async function addProject(form: FormData) {
  await requireAdmin();

  const data = projectSchema.parse(Object.fromEntries(form));

  await prisma.project.create({ data });
  revalidatePath("/");
}
