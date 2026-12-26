import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import EducationForm from "../EducationForm";

export const metadata = { title: "Add education" };

export default async function NewEducationPage() {
  await requireAdmin();

  return (
    <>
      <PageHeader
        title="Add education"
        back={{ href: "/admin/education", label: "Back to education" }}
      />
      <EducationForm />
    </>
  );
}
