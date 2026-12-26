import EntryList from "@/components/admin/EntryList";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteSocialLink } from "./actions";

export const metadata = { title: "Social links" };

export default async function SocialLinksPage() {
  await requireAdmin();

  const links = await prisma.socialLink.findMany({
    orderBy: [{ order: "asc" }, { platform: "asc" }],
  });

  return (
    <>
      <PageHeader
        title="Social links"
        description="Shown at the top of the page, in Contact and in the footer."
        action={{ href: "/admin/social-links/new", label: "Add link" }}
      />
      <EntryList
        basePath="/admin/social-links"
        empty="No social links yet. Add your first one."
        entries={links.map((link) => ({
          id: link.id,
          title: link.platform,
          details: [link.url],
          isVisible: link.isVisible,
          remove: deleteSocialLink.bind(null, link.id),
        }))}
      />
    </>
  );
}
