"use server";

import { remove, save, type FormState } from "@/lib/admin-actions";
import { checked, date, number, text } from "@/lib/form-data";
import { prisma } from "@/lib/prisma";
import { educationSchema } from "@/lib/validation/education";

const readEducation = (form: FormData) => ({
  institution: text(form, "institution"),
  degree: text(form, "degree"),
  field: text(form, "field"),
  description: text(form, "description"),
  startDate: date(form, "startDate"),
  endDate: date(form, "endDate"),
  order: number(form, "order"),
  isVisible: checked(form, "isVisible"),
});

export async function createEducation(_state: FormState, form: FormData) {
  return save({
    schema: educationSchema,
    values: readEducation(form),
    write: async (data) =>
      prisma.education.create({
        data,
      }),
    returnTo: "/admin/education",
    notice: "created",
  });
}

export async function updateEducation(
  id: string,
  _state: FormState,
  form: FormData,
) {
  return save({
    schema: educationSchema,
    values: readEducation(form),
    write: async (data) =>
      prisma.education.update({
        where: { id },
        data,
      }),
    returnTo: "/admin/education",
    notice: "updated",
  });
}

export async function deleteEducation(id: string) {
  return remove(
    () => prisma.education.delete({ where: { id } }),
    "/admin/education",
  );
}
