import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client.ts";

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
});

const prisma = new PrismaClient({ adapter });

async function main() {
   const p1=await prisma.problems.findMany();

   const p2=await prisma.problems.findUnique({
      where: {
        id:1
      }
   });

   const p3=await prisma.problems.update({

       where: {
             id:4
       },
       data: {
             
             difficulty:"hard",
             
       }
   });
   const p4=await prisma.problems.findUnique({
          where: {
                id:4
          }
   }) ;
   console.log(p4);
}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect();
    });