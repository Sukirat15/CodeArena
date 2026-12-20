import { createHash } from "crypto";
import jwt from "jsonwebtoken";

function authenticatToken(req,res,next){
    const authHeader=req.headers.authorization;

    const token=authHeader&&authHeader.split(" ")[1];

    if(!token){
        return res.status(401).json({
            message:"Access Token Required"
        });
    }

    try{
        console.log(
    "Middleware secret fingerprint:",
    createHash("sha256")
        .update(process.env.JWT_SECRET || "")
        .digest("hex")
        .slice(0, 12)
);
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.user=decoded;
        next();
    }
    catch(error){
        console.log("JWT Error:", error.name);
        console.log("JWT Message:", error.message); 
        return res.status(403).json({
            message:"Invalid or expired Token"
        })
    }
}
export default authenticatToken;