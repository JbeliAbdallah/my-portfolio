import Link from "next/link";
import MessageList from "@/components/admin/MessageList";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  await requireAdmin();

  const [
    profile,
    messages,
    projects,
    experience,
    skills,
    services,
    education,
    courses,
    videos,
  ] = await Promise.all([
    prisma.profile.findFirst(),
    prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 4 }),
    prisma.project.count(),
    prisma.experience.count(),
    prisma.skill.count(),
    prisma.service.count(),
    prisma.education.count(),
    prisma.course.count(),
    prisma.video.count(),
  ]);

  const sections = [
    { label: "Projects", count: projects, href: "/admin/projects" },
    { label: "Experience", count: experience, href: "/admin/experience" },
    { label: "Skills", count: skills, href: "/admin/skills" },
    { label: "Services", count: services, href: "/admin/services" },
    { label: "Education", count: education, href: "/admin/education" },
    { label: "Courses", count: courses, href: "/admin/courses" },
    { label: "Videos", count: videos, href: "/admin/videos" },
  ];

  const firstName = profile?.fullName.split(" ")[0];

  return (
    <>
      <PageHeader
        title={firstName ? `Hello, ${firstName}` : "Hello"}
        description="What is on your portfolio today."
        action={{ href: "/admin/projects/new", label: "Add project" }}
      />

      <section aria-label="Content">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
          {sections.map((section) => (
            <li key={section.href} className="bg-surface">
              <Link
                href={section.href}
                className="block h-full p-5 transition-colors hover:bg-paper hover:text-teal"
              >
                <span className="block text-3xl font-bold">
                  {section.count}
                </span>
                <span className="text-muted">{section.label}</span>
              </Link>
            </li>
          ))}
          <li className="bg-surface">
            <Link
              href="/admin/profile"
              className="block h-full p-5 transition-colors hover:bg-paper hover:text-teal"
            >
              <span className="block text-lg/9 font-bold">Edit</span>
              <span className="text-muted">Profile and CV</span>
            </Link>
          </li>
        </ul>
      </section>

      <section className="mt-12">
        <div className="mb-3 flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold">Latest messages</h2>
          {messages.length > 0 && (
            <Link href="/admin/messages" className="text-link">
              See all
            </Link>
          )}
        </div>
        <MessageList messages={messages} />
      </section>
    </>
  );
}
