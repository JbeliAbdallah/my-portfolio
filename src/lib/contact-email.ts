import type { ContactInput } from "@/lib/validation/contact";

/**
 * Emails a contact message to the site owner through Resend.
 * The message is already saved in the database, so a failure here is logged
 * and never shown to the visitor.
 */
export async function emailContactMessage(message: ContactInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;

  if (!apiKey || !to) {
    console.warn(
      "Contact email not sent: set RESEND_API_KEY and CONTACT_EMAIL.",
    );
    return;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: message.email,
        subject: `Portfolio: ${message.subject.replace(/\s+/g, " ")}`,
        text: `${message.message}\n\nFrom: ${message.name}\nEmail: ${message.email}\n\nReply to this email to answer them.`,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error(
        `Contact email failed: ${response.status} ${await response.text()}`,
      );
    }
  } catch (error) {
    console.error("Contact email failed", error);
  }
}
