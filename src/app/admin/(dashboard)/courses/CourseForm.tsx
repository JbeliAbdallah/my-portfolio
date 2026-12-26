import AdminForm from "@/components/admin/AdminForm";
import FileField from "@/components/admin/FileField";
import TitleAndSlug from "@/components/admin/TitleAndSlug";
import { Checkbox, TextArea, TextField } from "@/components/admin/fields";
import type { Course } from "@/generated/prisma/client";
import { createCourse, updateCourse } from "./actions";

/** Used to add a course, and to edit one when it is given. */
export default function CourseForm({ course }: { course?: Course }) {
  return (
    <AdminForm
      action={course ? updateCourse.bind(null, course.id) : createCourse}
      submitLabel={course ? "Save changes" : "Add course"}
      cancelHref="/admin/courses"
    >
      <TitleAndSlug title={course?.title} slug={course?.slug} />
      <TextArea
        label="Description"
        name="description"
        required
        defaultValue={course?.description}
      />
      <FileField label="Picture" name="image" current={course?.imageUrl} />
      <TextField
        label="Course link"
        name="courseUrl"
        type="url"
        defaultValue={course?.courseUrl ?? ""}
        placeholder="https://"
      />
      <Checkbox
        label="Show on the website"
        name="isPublished"
        defaultChecked={course?.isPublished ?? true}
      />
    </AdminForm>
  );
}
