"use server";

import { remove, save, type FormState } from "@/lib/admin-actions";
import { checked, text } from "@/lib/form-data";
import { prisma } from "@/lib/prisma";
import { readFileField } from "@/lib/upload";
import { courseSchema } from "@/lib/validation/course";

const readCourse = (form: FormData) => ({
  title: text(form, "title"),
  slug: text(form, "slug"),
  description: text(form, "description"),
  courseUrl: text(form, "courseUrl"),
  isPublished: checked(form, "isPublished"),
});

export async function createCourse(_state: FormState, form: FormData) {
  return save({
    schema: courseSchema,
    values: readCourse(form),
    write: async (data) =>
      prisma.course.create({
        data: {
          ...data,
          imageUrl: await readFileField(form, "image", "courses"),
        },
      }),
    returnTo: "/admin/courses",
    notice: "created",
  });
}

export async function updateCourse(
  id: string,
  _state: FormState,
  form: FormData,
) {
  return save({
    schema: courseSchema,
    values: readCourse(form),
    write: async (data) =>
      prisma.course.update({
        where: { id },
        data: {
          ...data,
          imageUrl: await readFileField(form, "image", "courses"),
        },
      }),
    returnTo: "/admin/courses",
    notice: "updated",
  });
}

export async function deleteCourse(id: string) {
  return remove(
    () => prisma.course.delete({ where: { id } }),
    "/admin/courses",
  );
}
