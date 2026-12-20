import { createHash } from "crypto";
import "dotenv/config";
import express from "express";
import bcrypt from "bcryptjs";
import prisma from "../prismaClient.js";
import jwt from "jsonwebtoken";

const router=express.Router();

router.post("/register",async(req,res)=>{
    try{
        const {username,email,password}=req.body;

        if(!username || !email|| !password){
            return res.status(400).json({
                message:"All fields are required"
            })
        }
        const existingUser=await prisma.users.findUnique({
            where:{
                  email:email
            }
        });

        if(existingUser){
            return res.status(409).json({
                message:"Email Already registered"
            })
        }
        const hashpassword=await bcrypt.hash(password,10);

        const newuser=await prisma.users.create({
            data:{
                username:username,
                email:email,
                password:hashpassword
            }
        });
        res.status(201).json({
            message:"User Registered Successfully",
            user:{
                id:newuser.id,
                username:newuser.username,
                email:newuser.email
            }
        });

    }
    catch(error){
          console.log("Registration error",error.message);
          res.status(500).json({
            message:"Registration failed"
          })
    }
});

router.post("/login",async(req,res)=>{
    try{
        const {email,password}=req.body;

        if(!email||!password){
            return res.status(400).json({
                message:"Email and Password are required"
            });
        }
        const user=await prisma.users.findUnique({
            where :{
                email:email
            }
        });
        if(!user){
            return res.status(401).json({
                message:"Invalid email or password"
            });
        }
        const isPassword=await bcrypt.compare(password,user.password);
        if(!isPassword){
             return res.status(401).json({
                message:"Invalid Email or password"
             });
        }
        console.log(
    "Login secret fingerprint:",
    createHash("sha256")
        .update(process.env.JWT_SECRET || "")
        .digest("hex")
        .slice(0, 12)
);
        const token=jwt.sign({
            userId:user.id
        },
        process.env.JWT_SECRET,
        {
        expiresIn:"1d"
        });

        res.status(200).json({
            message:"Login Successful",
            token:token,
            user:{
                id:user.id,
                username:user.username,
                email:user.email
            }
        });
    }
    catch(error){
        console.log("Error Message",error.message);
        res.status(500).json({
            message:"Login Failed"
        });
    }
});

export default router;


