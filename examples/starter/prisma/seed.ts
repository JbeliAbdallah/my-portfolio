import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

async function main() {
  const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD!, 12);

  await prisma.admin.create({
    data: { email: process.env.ADMIN_EMAIL!, passwordHash },
  });
  await prisma.$disconnect();
}

main();
