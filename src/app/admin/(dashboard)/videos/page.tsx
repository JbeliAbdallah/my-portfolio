import EntryList from "@/components/admin/EntryList";
import PageHeader from "@/components/admin/PageHeader";
import { requireAdmin } from "@/lib/auth";
import { formatMonthYear } from "@/lib/date";
import { prisma } from "@/lib/prisma";
import { deleteVideo } from "./actions";

export const metadata = { title: "Videos" };

export default async function VideosPage() {
  await requireAdmin();

  const videos = await prisma.video.findMany({
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
  });

  return (
    <>
      <PageHeader
        title="Videos"
        description="YouTube videos. The section is hidden while it is empty."
        action={{ href: "/admin/videos/new", label: "Add video" }}
      />
      <EntryList
        basePath="/admin/videos"
        empty="No videos yet. Add your first one."
        entries={videos.map((video) => ({
          id: video.id,
          title: video.title,
          image: video.thumbnailUrl,
          details: [
            video.publishedAt && formatMonthYear(video.publishedAt),
            video.youtubeUrl,
          ],
          isVisible: video.isVisible,
          remove: deleteVideo.bind(null, video.id),
        }))}
      />
    </>
  );
}
