// One-time corrections to the live content.
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

async function main() {
  const email = await prisma.profile.updateMany({
    data: { email: "abdallahjbeli55@gmail.com" },
  });
  const linkedin = await prisma.socialLink.updateMany({
    where: { platform: "LinkedIn" },
    data: { url: "https://www.linkedin.com/in/abdallah-jbeli" },
  });
  const project = await prisma.project.updateMany({
    where: { liveUrl: { contains: "my-portfolio-abdallah-jbeli.vercel.app" } },
    data: { liveUrl: "https://abdallah-jbeli.vercel.app" },
  });
  const favicon = await prisma.siteSettings.updateMany({
    data: { faviconUrl: "/icon.png" },
  });
  const test = await prisma.contactMessage.deleteMany({
    where: {
      email: "test@example.com",
      subject: "Test from your live portfolio",
    },
  });
  console.log("updated", {
    email: email.count,
    linkedin: linkedin.count,
    project: project.count,
    favicon: favicon.count,
    test: test.count,
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
