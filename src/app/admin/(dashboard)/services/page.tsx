import EntryList from "@/components/admin/EntryList";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteService } from "./actions";

export const metadata = { title: "Services" };

export default async function ServicesPage() {
  await requireAdmin();

  const services = await prisma.service.findMany({
    orderBy: [{ order: "asc" }, { title: "asc" }],
  });

  return (
    <>
      <PageHeader
        title="Services"
        description="What you can do for a team or a client."
        action={{ href: "/admin/services/new", label: "Add service" }}
      />
      <EntryList
        basePath="/admin/services"
        empty="No services yet. The section stays hidden until you add one."
        entries={services.map((service) => ({
          id: service.id,
          title: service.title,
          details: [service.description],
          isVisible: service.isVisible,
          remove: deleteService.bind(null, service.id),
        }))}
      />
    </>
  );
}
