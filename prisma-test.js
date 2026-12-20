import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client.ts";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
});

const prisma = new PrismaClient({ adapter });

async function main() {
    const problems = await prisma.problems.findMany();

    console.log("Problems fetched using Prisma:");
    console.log(problems);
}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect();
    });