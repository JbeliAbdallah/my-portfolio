import { FaPlay } from "react-icons/fa6";
import { formatMonthYear } from "@/lib/date";
import Section from "./Section";

type VideosProps = {
  videos: {
    id: string;
    title: string;
    description: string | null;
    youtubeUrl: string;
    thumbnailUrl: string | null;
    publishedAt: Date | null;
  }[];
};

export default function Videos({ videos }: VideosProps) {
  if (videos.length === 0) {
    return null;
  }

  return (
    <Section id="videos" title="Videos">
      <div className="grid gap-10 sm:grid-cols-2">
        {videos.map((video) => (
          <article key={video.id} className="reveal">
            <a
              href={video.youtubeUrl}
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <span className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-band">
                {video.thumbnailUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={video.thumbnailUrl}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#0b625d]">
                  <FaPlay aria-hidden className="ml-0.5 h-5 w-5" />
                </span>
              </span>
              <h3 className="mt-4 text-xl font-bold group-hover:text-teal">
                {video.title}
              </h3>
            </a>
            {video.description && (
              <p className="mt-2 leading-relaxed text-muted">
                {video.description}
              </p>
            )}
            {video.publishedAt && (
              <p className="mt-2 text-sm text-muted">
                {formatMonthYear(video.publishedAt)}
              </p>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
