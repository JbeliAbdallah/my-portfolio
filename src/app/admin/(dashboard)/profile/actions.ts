"use server";

import { save, type FormState } from "@/lib/admin-actions";
import { text } from "@/lib/form-data";
import { prisma } from "@/lib/prisma";
import { readFileField } from "@/lib/upload";
import { profileSchema } from "@/lib/validation/profile";

export async function saveProfile(_state: FormState, form: FormData) {
  return save({
    schema: profileSchema,
    values: {
      fullName: text(form, "fullName"),
      headline: text(form, "headline"),
      bio: text(form, "bio"),
      location: text(form, "location"),
      email: text(form, "email"),
      phone: text(form, "phone"),
    },
    write: async (values) => {
      const data = {
        ...values,
        avatarUrl: await readFileField(form, "avatar", "avatars"),
        cvUrl: await readFileField(form, "cv", "cv", "pdf"),
      };
      const profile = await prisma.profile.findFirst();

      return profile
        ? prisma.profile.update({ where: { id: profile.id }, data })
        : prisma.profile.create({ data });
    },
    returnTo: "/admin/profile",
    notice: "saved",
  });
}
