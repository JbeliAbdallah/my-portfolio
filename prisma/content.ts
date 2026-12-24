// Adds the CV content to the database. Safe to run again: it only adds what is
// missing and never changes or deletes an existing entry.
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

const month = (year: number, m: number) => new Date(Date.UTC(year, m - 1, 1));
const same = (a: string, b: string) =>
  a.trim().toLowerCase() === b.trim().toLowerCase();
const log = (action: string, what: string) =>
  console.log(`${action.padEnd(6)} ${what}`);

const profile = {
  fullName: "Abdallah Jbeli",
  headline: "Full-stack web developer working with React, Next.js and Node.js",
  bio: [
    "I build web applications from the database to the interface, and I teach programming and robotics.",
    "I hold a degree in Information Systems Development (DSI) from ISET Kebili. During my final-year internship at Run-IT I designed and developed a bio-waste collection system with route optimisation. Since then I have built an online store and a restaurant ordering system.",
    "I work independently and learn quickly. I'm looking for an IT team where I can put my skills to use and keep improving.",
  ].join("\n\n"),
  location: "Ksour Essef, Mahdia, Tunisia",
  email: "abdallahjbeli55@gmail.com",
  avatarUrl: "/uploads/avatars/2653c244-88cd-43d7-943d-8ba2deb9c628.jpg",
};

const socialLinks = [
  { platform: "LinkedIn", url: "https://www.linkedin.com/in/abdallah-jbeli" },
  { platform: "GitHub", url: "https://github.com/JbeliAbdallah" },
  { platform: "YouTube", url: "https://www.youtube.com/@AbdallahJbeliCode" },
];

const skills: [category: string, items: [name: string, icon?: string][]][] = [
  [
    "Frontend",
    [
      ["JavaScript", "javascript"],
      ["TypeScript", "typescript"],
      ["React", "react"],
      ["Next.js", "nextdotjs"],
      ["HTML5", "html5"],
      ["CSS3", "css"],
      ["Tailwind CSS", "tailwindcss"],
      ["Bootstrap"],
    ],
  ],
  [
    "Backend",
    [["Node.js", "nodedotjs"], ["Express.js", "express"], ["October CMS"]],
  ],
  [
    "Database",
    [
      ["PostgreSQL", "postgresql"],
      ["MySQL", "mysql"],
      ["Prisma", "prisma"],
    ],
  ],
  ["Programming", [["Python", "python"], ["Algorithms"], ["Scratch"]]],
  [
    "Robotics",
    [
      ["Arduino"],
      ["Micro:bit"],
      ["ESP32"],
      ["LEGO Mindstorms EV3"],
      ["L298N motor drivers"],
      ["Bluetooth control"],
      ["Sensors"],
      ["Electronics"],
      ["3D printing"],
      ["Robot design"],
      ["Robot assembly"],
      ["Robot programming"],
    ],
  ],
  [
    "Tools",
    [
      ["Git", "git"],
      ["GitHub", "github"],
      ["Jira"],
      ["Trello"],
      ["UML"],
      ["Agile"],
    ],
  ],
];

// Newest is shown first, so the lead project is created last.
const projects = [
  {
    title: "Restaurant QR ordering",
    slug: "restaurant-qr-ordering",
    description:
      "Guests scan the QR code on their table, browse the menu and send their order. Staff manage the menu, tables and incoming orders from an admin area.",
    githubUrl: "https://github.com/JbeliAbdallah/restaurant-system",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    featured: false,
  },
  {
    title: "Developer Portfolio CMS",
    slug: "developer-portfolio-cms",
    description:
      "This website. Every project, skill and message is managed from a private admin dashboard that I built with it.",
    githubUrl: "https://github.com/JbeliAbdallah/my-portfolio",
    technologies: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Cloudinary",
    ],
    featured: false,
  },
  {
    title: "Oussema 3D online store",
    slug: "3d-commerce-platform",
    description:
      "A multilingual online store for 3D-printed products.\n\nCustomers browse by category and place orders. The back office covers products, stock, customers, orders and invoices.",
    imageUrl: "/projects/3d-commerce-platform.webp",
    liveUrl: "https://3d-commerce-platform.vercel.app",
    githubUrl: "https://github.com/JbeliAbdallah/3d-commerce-platform",
    technologies: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Cloudinary",
    ],
    featured: true,
  },
  {
    title: "Bio-waste collection system",
    slug: "bio-waste-collection",
    description:
      "A web system that organises bio-waste collection between companies and truck drivers. I designed and developed it during my final-year internship at Run-IT.\n\nIt covers the whole operation: which driver takes each job, which truck they use, and where the waste points are on the map.\n\nDijkstra's algorithm finds the shortest route to each point.",
    technologies: ["React", "Node.js", "Express", "MySQL"],
    featured: true,
  },
];

const experiences = [
  {
    company: "Elite Robotique",
    position: "Programming and Robotics Instructor",
    startDate: month(2025, 9),
    endDate: null,
    isCurrent: true,
    description: [
      "Built 7 robots for MRC Tunisia 2026, where our teams took 9 podium places.",
      "Teach and supervise several groups of about 10 students.",
      "Prepare lessons, exercises and practical projects independently.",
      "Teach algorithms, Python, Scratch, Arduino, Micro:bit, electronics and more.",
      "Have run two Python courses and an introduction to web development.",
    ],
  },
  {
    company: "Run-IT",
    position: "Web Developer Intern (final-year project)",
    startDate: month(2025, 2),
    endDate: month(2025, 5),
    description: [
      "Designed and developed a bio-waste collection management system.",
      "Built it with React, Node.js, Express and MySQL.",
      "Implemented Dijkstra's algorithm to optimise collection routes.",
    ],
  },
  {
    company: "RINC-Technologie",
    position: "Web Developer Intern",
    startDate: month(2024, 1),
    endDate: month(2024, 2),
    description: ["Developed and maintained websites with October CMS."],
  },
  {
    company: "RINC-Technologie",
    position: "Web Developer Intern (introductory)",
    startDate: month(2023, 1),
    endDate: month(2023, 2),
    description: [
      "Helped build a contact form with PHP and Bootstrap.",
      "Learned how a development team runs a project.",
    ],
  },
];

const education = [
  {
    degree: "Bachelor's degree",
    field: "Information Systems Development (DSI)",
    institution: "Higher Institute of Technological Studies of Kebili (ISET)",
    startDate: month(2022, 9),
    endDate: month(2025, 6),
    order: 1,
  },
  {
    degree: "Technical Baccalaureate",
    field: null,
    institution: "Lycée Abou El Kasem Chebbi, Ksour Essef",
    startDate: null,
    endDate: month(2022, 6),
    order: 2,
  },
];

async function main() {
  if (await prisma.profile.findFirst()) {
    log("kept", "profile");
  } else {
    await prisma.profile.create({ data: profile });
    log("added", "profile");
  }

  if (await prisma.siteSettings.findFirst()) {
    log("kept", "site settings");
  } else {
    await prisma.siteSettings.create({
      data: {
        siteName: profile.fullName,
        siteDescription:
          "Abdallah Jbeli is a full-stack web developer in Tunisia working with React, Next.js and Node.js.",
      },
    });
    log("added", "site settings");
  }

  const oldLinks = await prisma.socialLink.findMany();
  for (const [order, link] of socialLinks.entries()) {
    const old = oldLinks.find((l) => same(l.platform, link.platform));
    if (!old) {
      await prisma.socialLink.create({
        data: { ...link, icon: link.platform, order },
      });
      log("added", `${link.platform} link`);
    } else {
      log("kept", `${link.platform} link`);
      if (old.url.replace(/\/$/, "") !== link.url) {
        console.log(`       is ${old.url}, you gave ${link.url}`);
      }
    }
  }

  const oldSkills = await prisma.skill.findMany();
  let order = Math.max(0, ...oldSkills.map((s) => s.order));
  for (const [category, items] of skills) {
    for (const [name, icon] of items) {
      if (oldSkills.some((s) => same(s.name, name))) {
        log("kept", `skill ${name}`);
        continue;
      }
      order += 1;
      await prisma.skill.create({
        data: { name, category, icon: icon ?? null, order },
      });
      log("added", `skill ${name}`);
    }
  }

  const oldProjects = await prisma.project.findMany();
  for (const project of projects) {
    if (
      oldProjects.some(
        (p) => p.slug === project.slug || same(p.title, project.title),
      )
    ) {
      log("kept", `project ${project.title}`);
      continue;
    }
    await prisma.project.create({ data: project });
    log("added", `project ${project.title}`);
  }

  const oldJobs = await prisma.experience.findMany();
  for (const { description, ...job } of experiences) {
    const exists = oldJobs.some(
      (e) =>
        same(e.company, job.company) &&
        e.startDate.getUTCFullYear() === job.startDate.getUTCFullYear(),
    );
    if (exists) {
      log("kept", `experience ${job.company}`);
      continue;
    }
    await prisma.experience.create({
      data: { ...job, description: description.join("\n"), order: 0 },
    });
    log("added", `experience ${job.company}`);
  }

  if (await prisma.education.count()) {
    log("kept", "education");
  } else {
    await prisma.education.createMany({ data: education });
    log("added", "education");
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
