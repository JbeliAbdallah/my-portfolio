import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Home() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main>
      <Hero name="Your Name" role="Web developer" />
      {projects.map((project) => (
        <article key={project.id} className="mx-auto max-w-4xl p-6">
          <h2 className="text-2xl font-bold">{project.title}</h2>
          <p>{project.description}</p>
        </article>
      ))}
      <ContactForm />
    </main>
  );
}
