import { getSkillIcon } from "@/lib/skill-icons";

type Skill = {
  id: string;
  name: string;
  category: string | null;
  icon: string | null;
};

type SkillsProps = {
  skills: Skill[];
};

export default function Skills({ skills }: SkillsProps) {
  if (skills.length === 0) {
    return null;
  }

  const groups = new Map<string, Skill[]>();

  for (const skill of skills) {
    const category = skill.category || "Other";
    groups.set(category, [...(groups.get(category) ?? []), skill]);
  }

  return (
    <section id="skills" className="bg-surface px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Skills
        </h2>

        <dl className="mt-10 grid gap-x-14 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {[...groups].map(([category, items]) => (
            <div key={category} className="reveal">
              <dt className="font-bold text-teal">{category}</dt>
              <dd>
                <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2.5">
                  {items.map((skill) => {
                    const Icon = skill.icon ? getSkillIcon(skill.icon) : null;

                    return (
                      <li
                        key={skill.id}
                        className="inline-flex items-center gap-2 text-lg"
                      >
                        {Icon && (
                          <Icon aria-hidden className="h-4 w-4 text-muted" />
                        )}
                        {skill.name}
                      </li>
                    );
                  })}
                </ul>
                {category === "Robotics" && (
                  <a href="#teaching-topics" className="text-link mt-4">
                    See everything I teach
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
