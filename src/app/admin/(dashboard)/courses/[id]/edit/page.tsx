import { notFound } from "next/navigation";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import CourseForm from "../../CourseForm";

export const metadata = { title: "Edit course" };

export default async function EditCoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();

  const { id } = await params;
  const course = await prisma.course.findUnique({ where: { id } });

  if (!course) notFound();

  return (
    <>
      <PageHeader
        title="Edit course"
        back={{ href: "/admin/courses", label: "Back to courses" }}
      />
      <CourseForm course={course} />
    </>
  );
}
