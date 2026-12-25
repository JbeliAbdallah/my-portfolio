import { competition } from "@/content/recruiter";
import RobotViewer from "@/components/portfolio/RobotViewer";

export default function Competition() {
  return (
    <section
      id="competition"
      className="bg-surface px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-5xl">
          {competition.title}
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          {competition.intro}
        </p>

        <h3 className="mt-12 text-2xl font-bold">
          Elite Robotique&apos;s results
        </h3>
        <dl className="mt-6 grid gap-7 sm:grid-cols-3">
          {competition.results.map((result) => (
            <div key={result.place} className="reveal">
              <dt className="text-xl font-semibold text-teal">
                {result.place}
              </dt>
              {result.categories.map((category) => (
                <dd key={category} className="mt-1 text-lg">
                  {category}
                </dd>
              ))}
            </div>
          ))}
        </dl>

        <h3 className="mt-16 text-2xl font-bold">
          How the robots are made and how they work
        </h3>
        <p className="mt-2 mb-6 max-w-2xl leading-relaxed text-muted">
          A 72-second film with music. Each step is explained on screen.
        </p>
        {/* preload="none": the film is only downloaded when a visitor plays it. */}
        <video
          controls
          playsInline
          preload="none"
          poster="/videos/robots-film.webp"
          width={1600}
          height={900}
          aria-label="Film about how the 7 robots are made and how they work"
          className="block aspect-video h-auto w-full rounded-2xl bg-band"
        >
          <source src="/videos/robots-film.mp4" type="video/mp4" />
          <a href="/videos/robots-film.mp4">Download the film</a>
        </video>

        <h3 id="robots" className="mt-16 scroll-mt-24 text-2xl font-bold">
          The 7 robots I built
        </h3>
        <p className="mt-2 mb-6 max-w-2xl leading-relaxed text-muted">
          Turn them around, watch them being built, or play a match.
        </p>
        <RobotViewer>
          <ul className="space-y-7">
            {competition.robots.map((robot) => (
              <li key={robot.title}>
                <p className="text-xl font-semibold">{robot.title}</p>
                <p className="mt-1 max-w-xl leading-relaxed text-muted">
                  {robot.text}
                </p>
              </li>
            ))}
          </ul>
        </RobotViewer>

        <figure className="reveal mt-16 grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          {/* A phone held sideways, with a real screenshot of the app. */}
          <div className="rounded-[1.1rem] bg-night p-1.5 ring-1 ring-line sm:rounded-[2rem] sm:p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/robots/elite-robotique-app.webp"
              alt="Screenshot of the Elite Robotique app: arrows to drive the robot, a speed bar set to 80 % and a red button that stops everything."
              width={1600}
              height={735}
              loading="lazy"
              className="h-auto w-full rounded-[0.8rem] sm:rounded-[1.4rem]"
            />
          </div>
          <figcaption>
            <h3 className="text-2xl font-bold text-balance">
              The app that drives the senior robots
            </h3>
            <p className="mt-3 text-lg leading-relaxed text-muted">
              The player uses the Elite Robotique app on a phone. Each button
              sends one letter over Bluetooth, for example F to go forward. The
              ESP32 board reads it and moves the robot.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
