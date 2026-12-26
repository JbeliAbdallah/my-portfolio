import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import SocialLinkForm from "../SocialLinkForm";

export const metadata = { title: "Add social link" };

export default async function NewSocialLinkPage() {
  await requireAdmin();

  return (
    <>
      <PageHeader
        title="Add social link"
        back={{ href: "/admin/social-links", label: "Back to social links" }}
      />
      <SocialLinkForm />
    </>
  );
}
