import { notFound } from "next/navigation";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import ServiceForm from "../../ServiceForm";

export const metadata = { title: "Edit service" };

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();

  const { id } = await params;
  const service = await prisma.service.findUnique({ where: { id } });

  if (!service) notFound();

  return (
    <>
      <PageHeader
        title="Edit service"
        back={{ href: "/admin/services", label: "Back to services" }}
      />
      <ServiceForm service={service} />
    </>
  );
}
