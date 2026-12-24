import { prisma } from "@/lib/prisma";

import Navbar from "@/components/portfolio/Navbar";
import Hero from "@/components/portfolio/Hero";
import About from "@/components/portfolio/About";
import Services from "@/components/portfolio/Services";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Experience from "@/components/portfolio/Experience";
import Education from "@/components/portfolio/Education";
import Competition from "@/components/portfolio/Competition";
import Courses from "@/components/portfolio/Courses";
import Videos from "@/components/portfolio/Videos";
import Contact from "@/components/portfolio/Contact";
import Teaching from "@/components/portfolio/Teaching";
import Community from "@/components/portfolio/Community";
import BackToTop from "@/components/portfolio/BackToTop";
import Footer from "@/components/portfolio/Footer";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{
    contactSuccess?: string;
    contactError?: string;
  }>;
}) {
  const { contactSuccess, contactError } = await searchParams;

  const [
    profile,
    settings,
    socialLinks,
    services,
    skills,
    projects,
    experiences,
    education,
    courses,
    videos,
  ] = await Promise.all([
    prisma.profile.findFirst(),

    prisma.siteSettings.findFirst(),

    prisma.socialLink.findMany({
      where: { isVisible: true },
      orderBy: { order: "asc" },
    }),

    prisma.service.findMany({
      where: { isVisible: true },
      orderBy: { order: "asc" },
    }),

    prisma.skill.findMany({
      where: { isVisible: true },
      orderBy: { order: "asc" },
    }),

    prisma.project.findMany({
      where: { isVisible: true },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    }),

    prisma.experience.findMany({
      where: { isVisible: true },
      orderBy: [{ order: "asc" }, { startDate: "desc" }],
    }),

    prisma.education.findMany({
      where: { isVisible: true },
      orderBy: [{ order: "asc" }, { startDate: "desc" }],
    }),

    prisma.course.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: "desc" },
    }),

    prisma.video.findMany({
      where: { isVisible: true },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    }),
  ]);

  const siteName = settings?.siteName || profile?.fullName || "My Portfolio";

  const fullName = profile?.fullName || "Your Name";

  const [intro, ...aboutParagraphs] = (profile?.bio ?? "")
    .split(/\n+/)
    .filter((paragraph) => paragraph.trim());

  const youtubeUrl =
    socialLinks.find((link) => link.platform === "YouTube")?.url ?? null;

  const navLinks = [
    projects.length > 0 && { href: "#projects", label: "Projects" },
    experiences.length > 0 && { href: "#experience", label: "Experience" },
    skills.length > 0 && { href: "#skills", label: "Skills" },
    { href: "#teaching", label: "Teaching" },
    education.length > 0 && { href: "#education", label: "Education" },
    { href: "#contact", label: "Contact" },
  ].filter((link) => link !== false);

  return (
    <div className="site min-h-screen bg-paper text-ink">
      <Navbar
        siteName={siteName}
        logoUrl={settings?.logoUrl ?? null}
        links={navLinks}
      />

      <main>
        <Hero
          fullName={fullName}
          headline={profile?.headline ?? null}
          intro={intro ?? null}
          location={profile?.location ?? null}
          avatarUrl={profile?.avatarUrl ?? null}
          cvUrl={profile?.cvUrl ?? null}
          hasProjects={projects.length > 0}
          socialLinks={socialLinks}
        />

        <Projects projects={projects} />

        <Experience experiences={experiences} />

        <Skills skills={skills} />

        <Services services={services} />

        <Teaching youtubeUrl={youtubeUrl} />

        <Competition />

        <Courses courses={courses} />

        <Videos videos={videos} />

        <Education education={education} />

        <Community />

        <About paragraphs={aboutParagraphs} />

        <Contact
          email={profile?.email ?? null}
          socialLinks={socialLinks}
          contactSuccess={contactSuccess}
          contactError={contactError}
        />
      </main>

      <Footer
        siteName={siteName}
        email={profile?.email ?? null}
        links={navLinks}
        socialLinks={socialLinks}
      />

      <BackToTop />
    </div>
  );
}
