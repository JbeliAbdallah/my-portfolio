type HeroProps = {
  name: string;
  role: string;
};

export default function Hero({ name, role }: HeroProps) {
  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <h1 className="text-6xl font-bold">{name}</h1>
      <p className="mt-4 text-2xl text-teal-700">{role}</p>
      <a href="#contact" className="mt-8 inline-block underline">
        Contact me
      </a>
    </section>
  );
}
