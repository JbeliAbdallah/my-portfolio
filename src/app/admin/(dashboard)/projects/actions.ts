"use server";

import { remove, save, type FormState } from "@/lib/admin-actions";
import { checked, list, text } from "@/lib/form-data";
import { prisma } from "@/lib/prisma";
import { readFileField } from "@/lib/upload";
import { projectSchema } from "@/lib/validation/project";

const readProject = (form: FormData) => ({
  title: text(form, "title"),
  slug: text(form, "slug"),
  description: text(form, "description"),
  liveUrl: text(form, "liveUrl"),
  githubUrl: text(form, "githubUrl"),
  technologies: list(form, "technologies"),
  featured: checked(form, "featured"),
  isVisible: checked(form, "isVisible"),
});

export async function createProject(_state: FormState, form: FormData) {
  return save({
    schema: projectSchema,
    values: readProject(form),
    write: async (data) =>
      prisma.project.create({
        data: {
          ...data,
          imageUrl: await readFileField(form, "image", "projects"),
        },
      }),
    returnTo: "/admin/projects",
    notice: "created",
  });
}

export async function updateProject(
  id: string,
  _state: FormState,
  form: FormData,
) {
  return save({
    schema: projectSchema,
    values: readProject(form),
    write: async (data) =>
      prisma.project.update({
        where: { id },
        data: {
          ...data,
          imageUrl: await readFileField(form, "image", "projects"),
        },
      }),
    returnTo: "/admin/projects",
    notice: "updated",
  });
}

export async function deleteProject(id: string) {
  return remove(
    () => prisma.project.delete({ where: { id } }),
    "/admin/projects",
  );
}
