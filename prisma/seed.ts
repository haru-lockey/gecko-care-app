import { PrismaClient, Prisma } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

const geckoData: Prisma.GeckoCreateInput[] = [
  {
    name: "しのぶ",
    feedingInterval: 3,
  },
];

export async function main() {
  for (const g of geckoData) {
    await prisma.gecko.create({ data: g });
  }
}

main();
