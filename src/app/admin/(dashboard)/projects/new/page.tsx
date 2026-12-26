import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import ProjectForm from "../ProjectForm";

export const metadata = { title: "Add project" };

export default async function NewProjectPage() {
  await requireAdmin();

  return (
    <>
      <PageHeader
        title="Add project"
        back={{ href: "/admin/projects", label: "Back to projects" }}
      />
      <ProjectForm />
    </>
  );
}
