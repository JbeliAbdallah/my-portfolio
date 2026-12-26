"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";

const messageSchema = z.object({
  name: z.string().trim().min(2),
  email: z.email(),
  text: z.string().trim().min(10),
});

export async function sendMessage(form: FormData) {
  const data = messageSchema.parse(Object.fromEntries(form));

  await prisma.message.create({ data });

  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL,
      reply_to: data.email,
      subject: `Message from ${data.name}`,
      text: data.text,
    }),
  });
}
