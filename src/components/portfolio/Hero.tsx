import { availability } from "@/content/recruiter";
import SocialLinks from "./SocialLinks";

type HeroProps = {
  fullName: string;
  headline: string | null;
  intro: string | null;
  location: string | null;
  avatarUrl: string | null;
  cvUrl: string | null;
  hasProjects: boolean;
  socialLinks: { id: string; platform: string; url: string }[];
};

export default function Hero({
  fullName,
  headline,
  intro,
  location,
  avatarUrl,
  cvUrl,
  hasProjects,
  socialLinks,
}: HeroProps) {
  return (
    <section id="home" className="px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
      <div
        className={`mx-auto grid max-w-6xl items-center gap-10 lg:gap-16 ${avatarUrl ? "md:grid-cols-[1fr_minmax(0,24rem)]" : ""}`}
      >
        <div className="rise-in max-w-2xl min-w-0">
          <h1 className="text-5xl font-extrabold tracking-tight text-balance break-words sm:text-6xl lg:text-7xl">
            {fullName}
          </h1>

          {headline && (
            <p className="mt-5 text-xl font-semibold text-balance text-teal sm:text-2xl">
              {headline}
            </p>
          )}

          {intro && (
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              {intro}
            </p>
          )}

          <p className="mt-5 font-medium">
            {availability}
            {location && <span className="block text-muted">{location}</span>}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noreferrer"
                className="button-primary"
              >
                View my CV
              </a>
            ) : (
              hasProjects && (
                <a href="#projects" className="button-primary">
                  See my projects
                </a>
              )
            )}
            <a href="#contact" className="button-secondary">
              Contact me
            </a>
          </div>

          <div className="mt-5">
            <SocialLinks links={socialLinks} />
          </div>
        </div>

        {avatarUrl && (
          <div className="fade-in aspect-square overflow-hidden rounded-2xl bg-night md:aspect-[4/5]">
            {/* Taller than its frame, so a waist-up photo shows head and shoulders. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatarUrl}
              alt={`Portrait of ${fullName}`}
              fetchPriority="high"
              className="h-[158%] w-full object-cover object-top"
            />
          </div>
        )}
      </div>
    </section>
  );
}
