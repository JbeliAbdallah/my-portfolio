import type { Metadata } from "next";
import Notice from "@/components/admin/Notice";
import Sidebar from "@/components/admin/Sidebar";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: { index: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  const [settings, unreadMessages] = await Promise.all([
    prisma.siteSettings.findFirst(),
    prisma.contactMessage.count({ where: { isRead: false } }),
  ]);

  return (
    <div className="min-h-screen lg:flex">
      <Sidebar
        siteName={settings?.siteName ?? "My portfolio"}
        logoUrl={settings?.logoUrl ?? null}
        unreadMessages={unreadMessages}
      />
      <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12 lg:py-10">
        <div className="mx-auto max-w-5xl">
          <Notice />
          {children}
        </div>
      </main>
    </div>
  );
}
