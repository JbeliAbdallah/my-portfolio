import RouteDemo from "./RouteDemo";

type Project = {
  id: string;
  title: string;
  slug: string;
  description: string;
  imageUrl: string | null;
  liveUrl: string | null;
  githubUrl: string | null;
  technologies: string[];
};

type ProjectsProps = {
  projects: Project[];
};

// This project has no public demo, so the page shows its routing idea instead.
const routeProjectSlug = "bio-waste-collection";

export default function Projects({ projects }: ProjectsProps) {
  if (projects.length === 0) {
    return null;
  }

  const hasVisual = (project: Project) =>
    project.slug === routeProjectSlug || Boolean(project.imageUrl);
  const visual = projects.filter(hasVisual);
  const textOnly = projects.filter((project) => !hasVisual(project));

  return (
    <section id="projects" className="bg-surface px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Projects
        </h2>

        <div className="mt-12 space-y-20 sm:space-y-28">
          {visual.map((project, index) => (
            <article
              key={project.id}
              className={`reveal grid gap-8 ${index === 0 ? "items-start" : "items-center"} lg:gap-14 ${index % 2 ? "lg:grid-cols-[1.25fr_1fr]" : "lg:grid-cols-[1fr_1.25fr]"}`}
            >
              <ProjectText project={project} />

              <div className={index % 2 ? "lg:order-first" : ""}>
                {project.slug === routeProjectSlug ? (
                  <RouteDemo />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.imageUrl!}
                    alt={`Screenshot of ${project.title}`}
                    loading="lazy"
                    className="aspect-[16/10] w-full rounded-2xl border border-line object-cover object-top"
                  />
                )}
              </div>
            </article>
          ))}
        </div>

        {textOnly.length > 0 && (
          <div
            className={`grid gap-12 md:grid-cols-2 lg:gap-14 ${visual.length > 0 ? "mt-20 sm:mt-28" : ""}`}
          >
            {textOnly.map((project) => (
              <article key={project.id} className="reveal">
                <ProjectText project={project} />
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectText({ project }: { project: Project }) {
  const [lead, ...details] = project.description
    .split(/\n+/)
    .filter((line) => line.trim());

  return (
    <div>
      <h3 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">
        {project.title}
      </h3>

      <p className="mt-4 text-lg leading-relaxed">{lead}</p>

      {details.map((line) => (
        <p key={line} className="mt-3 leading-relaxed text-muted">
          {line}
        </p>
      ))}

      {project.technologies.length > 0 && (
        <p className="mt-5 font-medium text-teal">
          {project.technologies.join(", ")}
        </p>
      )}

      {(project.liveUrl || project.githubUrl) && (
        <div className="mt-5 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Visit ${project.title}`}
              className="button-primary"
            >
              Visit site
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`View the code of ${project.title}`}
              className="button-secondary"
            >
              View code
            </a>
          )}
        </div>
      )}
    </div>
  );
}
