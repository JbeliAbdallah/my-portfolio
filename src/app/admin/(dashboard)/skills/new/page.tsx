import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import SkillForm from "../SkillForm";

export const metadata = { title: "Add skill" };

export default async function NewSkillPage() {
  await requireAdmin();

  return (
    <>
      <PageHeader
        title="Add skill"
        back={{ href: "/admin/skills", label: "Back to skills" }}
      />
      <SkillForm />
    </>
  );
}
