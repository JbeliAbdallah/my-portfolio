import { notFound } from "next/navigation";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import SkillForm from "../../SkillForm";

export const metadata = { title: "Edit skill" };

export default async function EditSkillPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();

  const { id } = await params;
  const skill = await prisma.skill.findUnique({ where: { id } });

  if (!skill) notFound();

  return (
    <>
      <PageHeader
        title="Edit skill"
        back={{ href: "/admin/skills", label: "Back to skills" }}
      />
      <SkillForm skill={skill} />
    </>
  );
}
