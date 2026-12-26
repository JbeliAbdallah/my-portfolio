import { notFound } from "next/navigation";
import DeleteButton from "@/components/admin/DeleteButton";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { formatDateTime } from "@/lib/date";
import { prisma } from "@/lib/prisma";
import { deleteMessage, markMessageAsUnread } from "../actions";

export const metadata = { title: "Message" };

export default async function MessagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();

  const { id } = await params;
  const message = await prisma.contactMessage.findUnique({ where: { id } });

  if (!message) notFound();

  if (!message.isRead) {
    await prisma.contactMessage.update({
      where: { id },
      data: { isRead: true },
    });
  }

  const subject = message.subject || "No subject";
  const reply = `mailto:${message.email}?subject=${encodeURIComponent(`Re: ${subject}`)}`;

  return (
    <>
      <PageHeader
        title={subject}
        back={{ href: "/admin/messages", label: "Back to messages" }}
      />
      <article className="max-w-3xl rounded-2xl border border-line bg-surface p-5 sm:p-8">
        <p className="font-bold">{message.name}</p>
        <a href={`mailto:${message.email}`} className="text-link break-all">
          {message.email}
        </a>
        <p className="text-sm text-muted">
          {formatDateTime(message.createdAt)}
        </p>
        <p className="my-8 leading-relaxed break-words whitespace-pre-wrap">
          {message.message}
        </p>
        <div className="flex flex-wrap gap-3 border-t border-line pt-6">
          <a href={reply} className="button-primary">
            Reply by email
          </a>
          <form action={markMessageAsUnread.bind(null, id)}>
            <button type="submit" className="button-secondary">
              Mark as unread
            </button>
          </form>
          <DeleteButton name={subject} action={deleteMessage.bind(null, id)} />
        </div>
      </article>
    </>
  );
}
