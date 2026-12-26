"use server";

import { remove, save, type FormState } from "@/lib/admin-actions";
import { checked, number, text } from "@/lib/form-data";
import { prisma } from "@/lib/prisma";
import { socialLinkSchema } from "@/lib/validation/social-link";

const readSocialLink = (form: FormData) => ({
  platform: text(form, "platform"),
  url: text(form, "url"),
  order: number(form, "order"),
  isVisible: checked(form, "isVisible"),
});

export async function createSocialLink(_state: FormState, form: FormData) {
  return save({
    schema: socialLinkSchema,
    values: readSocialLink(form),
    write: async (data) =>
      prisma.socialLink.create({
        data,
      }),
    returnTo: "/admin/social-links",
    notice: "created",
  });
}

export async function updateSocialLink(
  id: string,
  _state: FormState,
  form: FormData,
) {
  return save({
    schema: socialLinkSchema,
    values: readSocialLink(form),
    write: async (data) =>
      prisma.socialLink.update({
        where: { id },
        data,
      }),
    returnTo: "/admin/social-links",
    notice: "updated",
  });
}

export async function deleteSocialLink(id: string) {
  return remove(
    () => prisma.socialLink.delete({ where: { id } }),
    "/admin/social-links",
  );
}
