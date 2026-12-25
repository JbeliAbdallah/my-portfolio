"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { emailContactMessage } from "@/lib/contact-email";
import { contactSchema } from "@/lib/validation/contact";

export async function sendContactMessage(formData: FormData) {
  // Hidden from people. Bots fill it in, so their message is dropped.
  if (formData.get("website")) {
    redirect("/?contactSuccess=true#contact");
  }

  const result = contactSchema.safeParse({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
  });

  if (!result.success) {
    redirect("/?contactError=validation#contact");
  }

  const data = result.data;

  try {
    await prisma.contactMessage.create({
      data: {
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
      },
    });
  } catch (error) {
    console.error("Contact message could not be saved", error);
    redirect("/?contactError=server#contact");
  }

  await emailContactMessage(data);

  revalidatePath("/admin");
  revalidatePath("/admin/messages");

  redirect("/?contactSuccess=true#contact");
}
