// One-time: correct the surname to Jebali. Links and the email address stay.
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

const fix = <T extends string | null>(text: T) =>
  text?.replaceAll("Abdallah Jbeli", "Abdallah Jebali") as T;

async function main() {
  for (const p of await prisma.profile.findMany()) {
    await prisma.profile.update({
      where: { id: p.id },
      data: {
        fullName: fix(p.fullName),
        headline: fix(p.headline),
        bio: fix(p.bio),
        cvUrl: p.cvUrl?.replace("Abdallah-Jbeli-CV", "Abdallah-Jebali-CV"),
        avatarUrl: p.avatarUrl?.replace(
          "/profile/abdallah-jbeli.webp",
          "/profile/abdallah-jebali.webp",
        ),
      },
    });
    console.log("profile corrected");
  }
  for (const s of await prisma.siteSettings.findMany()) {
    await prisma.siteSettings.update({
      where: { id: s.id },
      data: {
        siteName: fix(s.siteName),
        siteDescription: fix(s.siteDescription),
      },
    });
    console.log("site settings corrected");
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
