"use server";

import { remove, save, type FormState } from "@/lib/admin-actions";
import { checked, date, text } from "@/lib/form-data";
import { prisma } from "@/lib/prisma";
import { readFileField } from "@/lib/upload";
import { videoSchema } from "@/lib/validation/video";

const readVideo = (form: FormData) => ({
  title: text(form, "title"),
  description: text(form, "description"),
  youtubeUrl: text(form, "youtubeUrl"),
  publishedAt: date(form, "publishedAt"),
  isVisible: checked(form, "isVisible"),
});

export async function createVideo(_state: FormState, form: FormData) {
  return save({
    schema: videoSchema,
    values: readVideo(form),
    write: async (data) =>
      prisma.video.create({
        data: {
          ...data,
          thumbnailUrl: await readFileField(form, "thumbnail", "videos"),
        },
      }),
    returnTo: "/admin/videos",
    notice: "created",
  });
}

export async function updateVideo(
  id: string,
  _state: FormState,
  form: FormData,
) {
  return save({
    schema: videoSchema,
    values: readVideo(form),
    write: async (data) =>
      prisma.video.update({
        where: { id },
        data: {
          ...data,
          thumbnailUrl: await readFileField(form, "thumbnail", "videos"),
        },
      }),
    returnTo: "/admin/videos",
    notice: "updated",
  });
}

export async function deleteVideo(id: string) {
  return remove(() => prisma.video.delete({ where: { id } }), "/admin/videos");
}
