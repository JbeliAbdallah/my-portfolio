import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminPage() {
  const [projects, skills, services, courses, videos, unreadMessages] =
    await Promise.all([
      prisma.project.count(),
      prisma.skill.count(),
      prisma.service.count(),
      prisma.course.count(),
      prisma.video.count(),
      prisma.contactMessage.count({
        where: { isRead: false },
      }),
    ]);

  const stats = [
    { label: "Projects", value: projects },
    { label: "Skills", value: skills },
    { label: "Services", value: services },
    { label: "Courses", value: courses },
    { label: "Videos", value: videos },
    { label: "Unread Messages", value: unreadMessages },
  ];

  return (
    <div>
      <div>
        <h1 className="text-3xl font-bold text-[#CCD0CF]">Dashboard</h1>
        <p className="mt-2 text-[#9BA8AB]">
          Overview of your portfolio content.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-[#4A5C6A] bg-[#11212D] p-6 transition duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/60"
          >
            <p className="text-sm text-[#9BA8AB]">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-[#CCD0CF]">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/admin/projects/new"
          className="rounded-lg bg-[#3B82F6] px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500"
        >
          + Add Project
        </Link>

        <Link
          href="/admin/skills/new"
          className="rounded-lg border border-[#4A5C6A] bg-[#11212D] px-4 py-2 text-sm font-medium text-[#CCD0CF] transition hover:bg-[#253745]"
        >
          + Add Skill
        </Link>

        <Link
          href="/admin/messages"
          className="rounded-lg border border-[#4A5C6A] bg-[#11212D] px-4 py-2 text-sm font-medium text-[#CCD0CF] transition hover:bg-[#253745]"
        >
          View Messages
        </Link>
      </div>
    </div>
  );
}
