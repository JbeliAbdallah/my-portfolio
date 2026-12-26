"use server";

import { save, type FormState } from "@/lib/admin-actions";
import { text } from "@/lib/form-data";
import { prisma } from "@/lib/prisma";
import { readFileField } from "@/lib/upload";
import { settingsSchema } from "@/lib/validation/settings";

export async function saveSiteSettings(_state: FormState, form: FormData) {
  return save({
    schema: settingsSchema,
    values: {
      siteName: text(form, "siteName"),
      siteDescription: text(form, "siteDescription"),
    },
    write: async (values) => {
      const data = {
        ...values,
        logoUrl: await readFileField(form, "logo", "logos"),
        faviconUrl: await readFileField(form, "favicon", "favicons"),
      };
      const settings = await prisma.siteSettings.findFirst();

      return settings
        ? prisma.siteSettings.update({ where: { id: settings.id }, data })
        : prisma.siteSettings.create({ data });
    },
    returnTo: "/admin/settings",
    notice: "saved",
  });
}
