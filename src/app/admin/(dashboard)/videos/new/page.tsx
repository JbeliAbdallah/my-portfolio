import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import VideoForm from "../VideoForm";

export const metadata = { title: "Add video" };

export default async function NewVideoPage() {
  await requireAdmin();

  return (
    <>
      <PageHeader
        title="Add video"
        back={{ href: "/admin/videos", label: "Back to videos" }}
      />
      <VideoForm />
    </>
  );
}
