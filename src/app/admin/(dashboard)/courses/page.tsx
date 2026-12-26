import EntryList from "@/components/admin/EntryList";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteCourse } from "./actions";

export const metadata = { title: "Courses" };

export default async function CoursesPage() {
  await requireAdmin();

  const courses = await prisma.course.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <PageHeader
        title="Courses"
        description="Courses you made. The section is hidden while it is empty."
        action={{ href: "/admin/courses/new", label: "Add course" }}
      />
      <EntryList
        basePath="/admin/courses"
        empty="No courses yet. Add your first one."
        entries={courses.map((course) => ({
          id: course.id,
          title: course.title,
          image: course.imageUrl,
          details: [course.courseUrl],
          isVisible: course.isPublished,
          remove: deleteCourse.bind(null, course.id),
        }))}
      />
    </>
  );
}
