import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import CourseForm from "../CourseForm";

export const metadata = { title: "Add course" };

export default async function NewCoursePage() {
  await requireAdmin();

  return (
    <>
      <PageHeader
        title="Add course"
        back={{ href: "/admin/courses", label: "Back to courses" }}
      />
      <CourseForm />
    </>
  );
}
