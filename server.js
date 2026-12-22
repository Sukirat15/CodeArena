
import "dotenv/config";
import prisma from "./prismaClient.js";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import authenticateToken from "./middleware/authMiddleware.js";
import executeCode from "./CodeExecutionService.js";

const app = express();

app.use(cors());
app.use(express.json());


// AUTHENTICATION ROUTES
app.use("/api/auth", authRoutes);


// HOME ROUTE
app.get("/", (req, res) => {
    res.send("Welcome to Codearena Backend");
});


// GET ALL PROBLEMS
app.get("/api/problems", async (req, res) => {
    try {
        const result = await prisma.problems.findMany({
            orderBy: {
                id: "asc"
            }
        });

        res.json(result);

    } catch (error) {
        console.log("Database error", error.message);

        res.status(500).json({
            message: "Failed to fetch problems"
        });
    }
});


// GET SINGLE PROBLEM
app.get("/api/problems/:id", async (req, res) => {
    console.log("PROBLEM DETAILS ROUTE HIT");

    try {
        const problemId = Number(req.params.id);

        if (!Number.isInteger(problemId) || problemId <= 0) {
            return res.status(400).json({
                message: "Invalid problem ID"
            });
        }

        const problem = await prisma.problems.findUnique({
            where: {
                id: problemId
            }
        });

        if (!problem) {
            return res.status(404).json({
                message: "Problem not found"
            });
        }

        res.json(problem);

    } catch (error) {
        console.log("Error fetching problem:", error.message);

        res.status(500).json({
            message: "Failed to fetch problem"
        });
    }
});


// SAVE SUBMISSION TO DATABASE
app.post("/api/submissions", authenticateToken, async (req, res) => {
    try {
        const userId = req.user.userId;

        const {
            problemId,
            language,
            sourceCode
        } = req.body;

        if (!userId || !problemId || !language || !sourceCode) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const result = await prisma.submissions.create({
            data: {
                user_id: userId,
                problem_id: problemId,
                language: language,
                source_code: sourceCode,
                status: "QUEUED"
            }
        });

        res.status(201).json({
            message: "Submission Received Successfully",
            submission: result
        });

    } catch (error) {
        console.log("Submission error", error.message);

        res.status(500).json({
            message: "Submission Failed"
        });
    }
});


// RUN CODE USING ONLINECOMPILER
app.post("/api/run", authenticateToken, async (req, res) => {
    try {
        const {
            sourceCode,
            language,
            stdin
        } = req.body;

        // Validate input
        if (!sourceCode || !language) {
            return res.status(400).json({
                message: "Source code and language are required"
            });
        }

        // Programming language IDs
        const languageIds = {
            c: 103,
            cpp: 105,
            java: 91,
            python: 113,
            javascript: 102,
            go: 107,
            rust: 108,
            php: 98,
            csharp: 51
        };

        // Get selected language ID
        const languageId = languageIds[language];

        if (!languageId) {
            return res.status(400).json({
                message: "Unsupported programming language"
            });
        }

        // Execute code
        const result = await executeCode(
            sourceCode,
            languageId,
            stdin || ""
        );

        // Send result to frontend
        res.json({
            status: result.status?.description,
            output: result.stdout,
            error: result.stderr,
            compileOutput: result.compile_output,
            executionTime: result.time,
            memory: result.memory
        });

    } catch (error) {
        console.log(
            "Code execution error:",
            error.response?.data || error.message
        );

        res.status(500).json({
            message: "Code execution failed. Please try again."
        });
    }
});


// START SERVER
app.listen(3000, () => {
    console.log("CodeArena running on server 3000");
});
