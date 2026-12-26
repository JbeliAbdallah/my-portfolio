import AdminForm from "@/components/admin/AdminForm";
import {
  Checkbox,
  DisplayOrder,
  SelectField,
  TextField,
} from "@/components/admin/fields";
import type { Skill } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { skillIconOptions } from "@/lib/skill-icons";
import { createSkill, updateSkill } from "./actions";

/** Used to add a skill, and to edit one when it is given. */
export default async function SkillForm({ skill }: { skill?: Skill }) {
  const categories = await prisma.skill.findMany({
    distinct: ["category"],
    where: { category: { not: null } },
    select: { category: true },
    orderBy: { category: "asc" },
  });

  return (
    <AdminForm
      action={skill ? updateSkill.bind(null, skill.id) : createSkill}
      submitLabel={skill ? "Save changes" : "Add skill"}
      cancelHref="/admin/skills"
    >
      <TextField
        label="Name"
        name="name"
        required
        maxLength={100}
        defaultValue={skill?.name}
      />
      <TextField
        label="Category"
        name="category"
        maxLength={100}
        list="skill-categories"
        autoComplete="off"
        defaultValue={skill?.category ?? ""}
        hint="Choose one you already use, or type a new one. Skills are grouped by category."
      />
      <datalist id="skill-categories">
        {categories.map(({ category }) => (
          <option key={category} value={category ?? ""} />
        ))}
      </datalist>
      <SelectField
        label="Icon"
        name="icon"
        defaultValue={skill?.icon ?? ""}
        options={[{ value: "", label: "No icon" }, ...skillIconOptions]}
      />
      <DisplayOrder defaultValue={skill?.order} />
      <Checkbox
        label="Show on the website"
        name="isVisible"
        defaultChecked={skill?.isVisible ?? true}
      />
    </AdminForm>
  );
}
