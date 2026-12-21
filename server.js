import "dotenv/config";
import prisma from "./prismaClient.js";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import authenticateToken from "./middleware/authMiddleware.js";


const app=express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.get("/",(req,res)=>{
    res.send("Welcome to Codearena Backend");
});

app.get("/api/problems",async(req,res)=>{
    try{
        const result=await prisma.problems.findMany({
            orderBy:{
                id: "asc"
            }
        });
        res.json(result);
    }
    catch(error){
        console.log("Database error",error.message);
        res.status(500).json({
            message:"Failed to fetch problems"
        });
    }
});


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


app.post("/api/submissions",authenticateToken,async(req,res)=>{
      try{
           const userId=req.user.userId;
          const {problemId,language,sourceCode,}=req.body;
          if(!userId || !problemId || !language || !sourceCode){
            return res.status(400).json({
                message:"All fields are required"
            });
          }
          const result=await prisma.submissions.create({
                data: {
                user_id: userId,
                problem_id: problemId,
                language: language,
                source_code: sourceCode,
                status: "QUEUED"
            }
          });

          res.status(201).json({
            message:"Submission Recieved Successfully",
            submission:result
          });
      }
      catch(error){
        console.log("Submission error",error.message);
        res.status(500).json({
            message:"Submission Failed"
        });
      }
});

app.listen(3000,()=>{
    console.log("CodeArena running on server 3000");
});





