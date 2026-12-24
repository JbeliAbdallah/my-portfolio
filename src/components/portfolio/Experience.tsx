import { companies } from "@/content/recruiter";
import { formatDateRange } from "@/lib/date";
import Section from "./Section";

type ExperienceProps = {
  experiences: {
    id: string;
    company: string;
    position: string;
    description: string | null;
    location: string | null;
    startDate: Date;
    endDate: Date | null;
    isCurrent: boolean;
  }[];
};

export default function Experience({ experiences }: ExperienceProps) {
  if (experiences.length === 0) {
    return null;
  }

  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-12">
        {experiences.map((job) => {
          const lines = (job.description ?? "")
            .split(/\n+/)
            .filter((line) => line.trim());

          const company = companies[job.company.trim().toLowerCase()];

          return (
            <li
              key={job.id}
              className="reveal grid gap-4 sm:grid-cols-[6.5rem_1fr] sm:gap-6"
            >
              <div>
                {company && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={company.logo}
                    alt=""
                    loading="lazy"
                    className="h-16 w-26 rounded-lg border border-line bg-white object-contain p-2"
                  />
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold sm:text-2xl">
                  {job.position}
                </h3>
                <p className="mt-1 font-medium">
                  <span className="text-teal">{job.company}</span>
                  {job.location && (
                    <span className="text-muted">, {job.location}</span>
                  )}
                </p>
                <p className="mt-1 text-muted">
                  {formatDateRange(
                    job.startDate,
                    job.endDate,
                    job.isCurrent || !job.endDate,
                  )}
                </p>

                {lines.length > 1 ? (
                  <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 leading-relaxed marker:text-teal">
                    {lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                ) : (
                  lines.length === 1 && (
                    <p className="mt-4 max-w-2xl leading-relaxed">{lines[0]}</p>
                  )
                )}

                {company?.links && (
                  <div className="mt-4 flex flex-wrap gap-x-6">
                    {company.links.map((link) => (
                      <a key={link.href} href={link.href} className="text-link">
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
