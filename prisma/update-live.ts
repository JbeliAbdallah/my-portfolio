// One-time: point the CV button at the new CV.
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

prisma.profile
  .updateMany({ data: { cvUrl: "/cv/Abdallah-Jbeli-CV.pdf" } })
  .then((result) => console.log("CV link updated", result.count))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
