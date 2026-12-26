import Link from "next/link";
import type { ContactMessage } from "@/generated/prisma/client";
import { formatDateTime } from "@/lib/date";

export default function MessageList({
  messages,
}: {
  messages: ContactMessage[];
}) {
  if (messages.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-control p-10 text-center text-muted">
        No messages yet. They appear here when someone uses the contact form.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
      {messages.map((message) => (
        <li key={message.id}>
          <Link
            href={`/admin/messages/${message.id}`}
            className="grid gap-x-6 gap-y-0.5 p-4 transition-colors hover:bg-paper sm:grid-cols-[1fr_auto] sm:p-5"
          >
            <span
              className={`truncate ${message.isRead ? "font-medium" : "font-extrabold"}`}
            >
              {!message.isRead && (
                <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-teal">
                  <span className="sr-only">Unread: </span>
                </span>
              )}
              {message.subject || "No subject"}
            </span>
            <span className="text-sm text-muted">
              {formatDateTime(message.createdAt)}
            </span>
            <span className="truncate text-muted">
              {message.name}: {message.message}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
