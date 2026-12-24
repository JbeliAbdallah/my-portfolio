import { teaching } from "@/content/recruiter";

export default function Teaching({
  youtubeUrl,
}: {
  youtubeUrl: string | null;
}) {
  return (
    <section
      id="teaching"
      className="bg-band px-5 py-20 text-white sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-4xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
          {teaching.title}
        </h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
          {teaching.intro}
        </p>

        <dl className="mt-14 max-w-4xl space-y-8">
          {teaching.points.map((point) => (
            <div
              key={point.title}
              className="reveal grid gap-2 md:grid-cols-[18rem_1fr] md:gap-10"
            >
              <dt className="text-xl font-bold text-balance">{point.title}</dt>
              <dd className="text-lg leading-relaxed text-white/85">
                {point.text}
              </dd>
            </div>
          ))}
        </dl>

        <div id="teaching-topics" className="mt-16 scroll-mt-28">
          <h3 className="text-2xl font-bold sm:text-3xl">What I teach</h3>
          <div className="mt-6 grid max-w-4xl gap-8 sm:grid-cols-2">
            {teaching.topics.map((topic) => (
              <div key={topic.title} className="reveal">
                <h4 className="text-lg font-bold">{topic.title}</h4>
                <ul className="mt-3 space-y-1.5 text-lg text-white/85">
                  {topic.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                  <li>And more</li>
                </ul>
              </div>
            ))}
          </div>
        </div>

        {youtubeUrl && (
          <a
            href={youtubeUrl}
            target="_blank"
            rel="noreferrer"
            className="button-light mt-12"
          >
            Watch my coding lessons on YouTube
          </a>
        )}
      </div>
    </section>
  );
}
