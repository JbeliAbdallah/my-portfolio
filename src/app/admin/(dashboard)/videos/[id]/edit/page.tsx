import { notFound } from "next/navigation";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import VideoForm from "../../VideoForm";

export const metadata = { title: "Edit video" };

export default async function EditVideoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();

  const { id } = await params;
  const video = await prisma.video.findUnique({ where: { id } });

  if (!video) notFound();

  return (
    <>
      <PageHeader
        title="Edit video"
        back={{ href: "/admin/videos", label: "Back to videos" }}
      />
      <VideoForm video={video} />
    </>
  );
}
