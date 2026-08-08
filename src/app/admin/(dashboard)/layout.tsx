import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { logout } from "./logout/actions";
import AdminNav from "@/components/ui/AdminNav";

const navigation: [string, string][] = [
  ["Dashboard", "/admin"],
  ["Profile", "/admin/profile"],
  ["Projects", "/admin/projects"],
  ["Skills", "/admin/skills"],
  ["Services", "/admin/services"],
  ["Experience", "/admin/experience"],
  ["Education", "/admin/education"],
  ["Courses", "/admin/courses"],
  ["Videos", "/admin/videos"],
  ["Social Links", "/admin/social-links"],
  ["Messages", "/admin/messages"],
  ["Settings", "/admin/settings"],
];

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getSession();

  if (!session) {
    redirect("/admin/login");
  }

  const settings = await prisma.siteSettings.findFirst();

  return (
    <div className="min-h-screen bg-[#06141B] text-[#CCD0CF]">
      <aside className="fixed inset-y-0 left-0 w-64 border-r border-[#4A5C6A]/40 bg-[#11212D] p-6">
        <Link href="/admin" className="flex justify-center">
          {settings?.logoUrl ? (
            <Image
              src={settings.logoUrl}
              alt={settings.siteName ?? "Logo"}
              width={160}
              height={50}
              className="h-10 w-auto object-contain"
              priority
            />
          ) : (
            <span className="text-xl font-bold text-[#CCD0CF]">
              Portfolio Admin
            </span>
          )}
        </Link>

        <AdminNav navigation={navigation} />

        <form action={logout} className="absolute bottom-6 left-6 right-6">
          <button
            type="submit"
            className="w-full rounded-lg border border-[#4A5C6A] px-4 py-2 text-sm text-[#9BA8AB] transition hover:border-[#3B82F6] hover:bg-[#253745] hover:text-[#CCD0CF]"
          >
            Log out
          </button>
        </form>
      </aside>

      <main className="ml-64 min-h-screen p-8">{children}</main>
    </div>
  );
}
