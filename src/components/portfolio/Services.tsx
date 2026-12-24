import Section from "./Section";

type ServicesProps = {
  services: { id: string; title: string; description: string }[];
};

export default function Services({ services }: ServicesProps) {
  if (services.length === 0) {
    return null;
  }

  return (
    <Section id="services" title="What I can work on">
      <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
        {services.map((service) => (
          <div key={service.id} className="reveal">
            <dt className="text-xl font-bold">{service.title}</dt>
            <dd className="mt-2 leading-relaxed text-muted">
              {service.description}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
