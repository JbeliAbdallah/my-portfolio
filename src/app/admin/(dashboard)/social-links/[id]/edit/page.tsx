import { notFound } from "next/navigation";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import SocialLinkForm from "../../SocialLinkForm";

export const metadata = { title: "Edit social link" };

export default async function EditSocialLinkPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();

  const { id } = await params;
  const link = await prisma.socialLink.findUnique({ where: { id } });

  if (!link) notFound();

  return (
    <>
      <PageHeader
        title="Edit social link"
        back={{ href: "/admin/social-links", label: "Back to social links" }}
      />
      <SocialLinkForm link={link} />
    </>
  );
}
