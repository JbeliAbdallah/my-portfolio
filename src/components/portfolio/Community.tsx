import { activities, events } from "@/content/recruiter";

export default function Community() {
  return (
    <section id="community" className="bg-surface px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div className="reveal">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Certifications and events
          </h2>
          <ul className="mt-8 space-y-5">
            {events.map((event) => (
              <li key={event.title}>
                <p className="text-lg font-semibold">{event.title}</p>
                <p className="text-muted">{event.date}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Outside work
          </h2>
          <ul className="mt-8 space-y-5">
            {activities.map((activity) => (
              <li key={activity.place}>
                <p className="text-lg font-semibold">{activity.title}</p>
                <p className="text-muted">{activity.place}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
