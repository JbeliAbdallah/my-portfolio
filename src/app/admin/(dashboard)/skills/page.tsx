import EntryList from "@/components/admin/EntryList";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteSkill } from "./actions";

export const metadata = { title: "Skills" };

export default async function SkillsPage() {
  await requireAdmin();

  const skills = await prisma.skill.findMany({
    orderBy: [{ order: "asc" }, { name: "asc" }],
  });
  const categories = Map.groupBy(skills, (skill) => skill.category ?? "Other");

  return (
    <>
      <PageHeader
        title="Skills"
        description="Grouped by category, in the same order as on the website."
        action={{ href: "/admin/skills/new", label: "Add skill" }}
      />
      {skills.length === 0 && (
        <EntryList
          basePath="/admin/skills"
          entries={[]}
          empty="No skills yet. Add your first one."
        />
      )}
      <div className="space-y-10">
        {[...categories].map(([category, items]) => (
          <section key={category}>
            <h2 className="mb-3 text-xl font-bold">{category}</h2>
            <EntryList
              basePath="/admin/skills"
              empty=""
              entries={items.map((skill) => ({
                id: skill.id,
                title: skill.name,
                isVisible: skill.isVisible,
                remove: deleteSkill.bind(null, skill.id),
              }))}
            />
          </section>
        ))}
      </div>
    </>
  );
}
