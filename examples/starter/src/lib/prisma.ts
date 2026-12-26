import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const saved = globalThis as { prisma?: PrismaClient };

export const prisma = saved.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") saved.prisma = prisma;
