import prisma from "./prismaClient.js";

async function test() {
    const testCases = await prisma.problem_test_cases.findMany({
        where: {
            problem_id: 1
        }
    });

    console.log(testCases);
}

test();