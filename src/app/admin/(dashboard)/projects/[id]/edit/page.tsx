import { notFound } from "next/navigation";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import ProjectForm from "../../ProjectForm";

export const metadata = { title: "Edit project" };

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();

  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id } });

  if (!project) notFound();

  return (
    <>
      <PageHeader
        title="Edit project"
        back={{ href: "/admin/projects", label: "Back to projects" }}
      />
      <ProjectForm project={project} />
    </>
  );
}
