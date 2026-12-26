"use server";

import { remove, save, type FormState } from "@/lib/admin-actions";
import { checked, number, text } from "@/lib/form-data";
import { prisma } from "@/lib/prisma";
import { serviceSchema } from "@/lib/validation/service";

const readService = (form: FormData) => ({
  title: text(form, "title"),
  description: text(form, "description"),
  order: number(form, "order"),
  isVisible: checked(form, "isVisible"),
});

export async function createService(_state: FormState, form: FormData) {
  return save({
    schema: serviceSchema,
    values: readService(form),
    write: async (data) =>
      prisma.service.create({
        data,
      }),
    returnTo: "/admin/services",
    notice: "created",
  });
}

export async function updateService(
  id: string,
  _state: FormState,
  form: FormData,
) {
  return save({
    schema: serviceSchema,
    values: readService(form),
    write: async (data) =>
      prisma.service.update({
        where: { id },
        data,
      }),
    returnTo: "/admin/services",
    notice: "updated",
  });
}

export async function deleteService(id: string) {
  return remove(
    () => prisma.service.delete({ where: { id } }),
    "/admin/services",
  );
}
