"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { remove } from "@/lib/admin-actions";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function markMessageAsUnread(id: string) {
  await requireAdmin();

  await prisma.contactMessage.updateMany({
    where: { id },
    data: { isRead: false },
  });

  revalidatePath("/admin", "layout");
  redirect("/admin/messages?notice=unread");
}

export async function deleteMessage(id: string) {
  return remove(
    () => prisma.contactMessage.delete({ where: { id } }),
    "/admin/messages",
  );
}
