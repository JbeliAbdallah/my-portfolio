import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import ServiceForm from "../ServiceForm";

export const metadata = { title: "Add service" };

export default async function NewServicePage() {
  await requireAdmin();

  return (
    <>
      <PageHeader
        title="Add service"
        back={{ href: "/admin/services", label: "Back to services" }}
      />
      <ServiceForm />
    </>
  );
}
