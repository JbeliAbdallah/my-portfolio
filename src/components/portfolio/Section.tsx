type SectionProps = {
  id: string;
  title: string;
  children: React.ReactNode;
};

/** Heading on the left, content on the right. Stacks on small screens. */
export default function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[17rem_1fr] lg:gap-16">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
