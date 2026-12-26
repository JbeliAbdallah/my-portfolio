import { notFound } from "next/navigation";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import EducationForm from "../../EducationForm";

export const metadata = { title: "Edit education" };

export default async function EditEducationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();

  const { id } = await params;
  const item = await prisma.education.findUnique({ where: { id } });

  if (!item) notFound();

  return (
    <>
      <PageHeader
        title="Edit education"
        back={{ href: "/admin/education", label: "Back to education" }}
      />
      <EducationForm item={item} />
    </>
  );
}
