"use server";

import { remove, save, type FormState } from "@/lib/admin-actions";
import { checked, date, number, text } from "@/lib/form-data";
import { prisma } from "@/lib/prisma";
import { experienceSchema } from "@/lib/validation/experience";

const readExperience = (form: FormData) => ({
  company: text(form, "company"),
  position: text(form, "position"),
  description: text(form, "description"),
  location: text(form, "location"),
  startDate: date(form, "startDate"),
  // A current job has no end date, even if one was left in the field.
  endDate: checked(form, "isCurrent") ? null : date(form, "endDate"),
  isCurrent: checked(form, "isCurrent"),
  order: number(form, "order"),
  isVisible: checked(form, "isVisible"),
});

export async function createExperience(_state: FormState, form: FormData) {
  return save({
    schema: experienceSchema,
    values: readExperience(form),
    write: async (data) =>
      prisma.experience.create({
        data,
      }),
    returnTo: "/admin/experience",
    notice: "created",
  });
}

export async function updateExperience(
  id: string,
  _state: FormState,
  form: FormData,
) {
  return save({
    schema: experienceSchema,
    values: readExperience(form),
    write: async (data) =>
      prisma.experience.update({
        where: { id },
        data,
      }),
    returnTo: "/admin/experience",
    notice: "updated",
  });
}

export async function deleteExperience(id: string) {
  return remove(
    () => prisma.experience.delete({ where: { id } }),
    "/admin/experience",
  );
}
