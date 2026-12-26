import { notFound } from "next/navigation";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import ExperienceForm from "../../ExperienceForm";

export const metadata = { title: "Edit job" };

export default async function EditExperiencePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();

  const { id } = await params;
  const job = await prisma.experience.findUnique({ where: { id } });

  if (!job) notFound();

  return (
    <>
      <PageHeader
        title="Edit job"
        back={{ href: "/admin/experience", label: "Back to experience" }}
      />
      <ExperienceForm job={job} />
    </>
  );
}
