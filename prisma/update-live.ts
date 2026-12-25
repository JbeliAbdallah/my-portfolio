// One-time: use the new profile photo.
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

prisma.profile
  .updateMany({ data: { avatarUrl: "/profile/abdallah-jbeli.webp" } })
  .then((result) => console.log("photo updated", result.count))
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
