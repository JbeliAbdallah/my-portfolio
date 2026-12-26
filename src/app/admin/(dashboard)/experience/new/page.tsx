import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import ExperienceForm from "../ExperienceForm";

export const metadata = { title: "Add job" };

export default async function NewExperiencePage() {
  await requireAdmin();

  return (
    <>
      <PageHeader
        title="Add job"
        back={{ href: "/admin/experience", label: "Back to experience" }}
      />
      <ExperienceForm />
    </>
  );
}
