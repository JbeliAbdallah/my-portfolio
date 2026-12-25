// One-time: apply ADMIN_EMAIL and ADMIN_PASSWORD to the admin account.
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

async function main() {
  const email = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "";

  if (!email.includes("@") || password.length < 8) {
    throw new Error("ADMIN_EMAIL or ADMIN_PASSWORD is missing or too short.");
  }

  const admins = await prisma.admin.findMany();
  const passwordHash = await bcrypt.hash(password, 12);
  const samePassword = await Promise.all(
    admins.map((admin) => bcrypt.compare(password, admin.passwordHash)),
  );

  // With a single account, that account is the one being reset, even if its
  // email changes. No old login is left behind.
  if (admins.length === 1) {
    await prisma.admin.update({
      where: { id: admins[0].id },
      data: { email, passwordHash },
    });
  } else {
    await prisma.admin.upsert({
      where: { email },
      update: { passwordHash },
      create: { email, passwordHash, name: "Admin" },
    });
  }

  console.log("ADMIN RESET", {
    accountsBefore: admins.length,
    accountsNow: await prisma.admin.count(),
    passwordIsNew: !samePassword.includes(true),
  });
}

main()
  .catch((error) => {
    console.error("ADMIN RESET FAILED", error.message);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
