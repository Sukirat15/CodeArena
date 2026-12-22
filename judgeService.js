
import prisma from "./prismaClient.js";
import executeCode from "./CodeExecutionService.js";

async function judgeSubmission(problemId, sourceCode, language) {

    // Step 1: Fetch all test cases for this problem
    const testCases = await prisma.problem_test_cases.findMany({
        where: {
            problem_id: problemId
        },
        orderBy: {
            id: "asc"
        }
    });

    // Step 2: Check whether test cases exist
    if (testCases.length === 0) {
        throw new Error("No test cases found for this problem");
    }

    // Step 3: Language mapping
    const languageIds = {
        c: 103,
        cpp: 105,
        java: 91,
        python: 113,
        javascript: 102
    };

    const languageId = languageIds[language];

    if (!languageId) {
        throw new Error("Unsupported programming language");
    }

    // Step 4: Execute each test case
    let passed = 0;

    for (const testCase of testCases) {

        const result = await executeCode(
            sourceCode,
            languageId,
            testCase.input
        );

        // Step 5: Handle compilation and runtime errors
        if (
            result.compile_output ||
            result.stderr ||
            result.status?.id !== 3
        ) {
            return {
                verdict: result.compile_output
                    ? "Compilation Error"
                    : result.status?.description || "Execution Error",
                passed,
                total: testCases.length
            };
        }

        // Step 6: Compare actual and expected output
        const actualOutput = (result.stdout || "").trim();
        const expectedOutput = testCase.expected_output.trim();

        if (actualOutput !== expectedOutput) {
            return {
                verdict: "Wrong Answer",
                passed,
                total: testCases.length
            };
        }

        passed++;
    }

    // Step 7: All test cases passed
    return {
        verdict: "Accepted",
        passed,
        total: testCases.length
    };
}

export default judgeSubmission;
