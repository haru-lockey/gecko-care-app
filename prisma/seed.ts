import { PrismaClient, Prisma } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const adapter = new PrismaLibSql({ url: "file:./prisma/dev.db" });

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
