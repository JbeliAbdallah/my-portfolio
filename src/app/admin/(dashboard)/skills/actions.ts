"use server";

import { remove, save, type FormState } from "@/lib/admin-actions";
import { checked, number, text } from "@/lib/form-data";
import { prisma } from "@/lib/prisma";
import { skillSchema } from "@/lib/validation/skill";

const readSkill = (form: FormData) => ({
  name: text(form, "name"),
  category: text(form, "category"),
  icon: text(form, "icon"),
  order: number(form, "order"),
  isVisible: checked(form, "isVisible"),
});

/** Refuses a name that another skill already has. */
const uniqueSkillSchema = (id?: string) =>
  skillSchema.refine(
    async ({ name }) =>
      !(await prisma.skill.findFirst({
        where: {
          name: { equals: name, mode: "insensitive" },
          NOT: { id },
        },
      })),
    { path: ["name"], error: "This skill is already in your list." },
  );

export async function createSkill(_state: FormState, form: FormData) {
  return save({
    schema: uniqueSkillSchema(),
    values: readSkill(form),
    write: async (data) => prisma.skill.create({ data }),
    returnTo: "/admin/skills",
    notice: "created",
  });
}

export async function updateSkill(
  id: string,
  _state: FormState,
  form: FormData,
) {
  return save({
    schema: uniqueSkillSchema(id),
    values: readSkill(form),
    write: async (data) => prisma.skill.update({ where: { id }, data }),
    returnTo: "/admin/skills",
    notice: "updated",
  });
}

export async function deleteSkill(id: string) {
  return remove(() => prisma.skill.delete({ where: { id } }), "/admin/skills");
}
