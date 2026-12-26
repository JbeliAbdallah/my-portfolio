import EntryList from "@/components/admin/EntryList";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteProject } from "./actions";

export const metadata = { title: "Projects" };

export default async function ProjectsPage() {
  await requireAdmin();

  const projects = await prisma.project.findMany({
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });

  return (
    <>
      <PageHeader
        title="Projects"
        description="Your work. Featured projects are shown first."
        action={{ href: "/admin/projects/new", label: "Add project" }}
      />
      <EntryList
        basePath="/admin/projects"
        empty="No projects yet. Add your first one."
        entries={projects.map((project) => ({
          id: project.id,
          title: project.title,
          image: project.imageUrl,
          tag: project.featured && "Featured",
          details: [project.technologies.join(", ")],
          isVisible: project.isVisible,
          remove: deleteProject.bind(null, project.id),
        }))}
      />
    </>
  );
}
