import MessageList from "@/components/admin/MessageList";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Messages" };

export default async function MessagesPage() {
  await requireAdmin();

  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });
  const unread = messages.filter((message) => !message.isRead).length;

  return (
    <>
      <PageHeader
        title="Messages"
        description={
          unread
            ? `${unread} of ${messages.length} not read yet.`
            : "Sent from the contact form. You have read them all."
        }
      />
      <MessageList messages={messages} />
    </>
  );
}
