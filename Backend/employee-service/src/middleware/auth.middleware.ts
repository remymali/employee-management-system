import{Request, Response, NextFunction} from 'express';
import jwt from "jsonwebtoken";
import {userRole} from '../types/auth.types'

export interface AuthenticatedRequest extends Request{
    user?:{
        userId: string,
        email: string,
        role: userRole
    }
}

export const AuthenticateToken= (req: AuthenticatedRequest, res: Response, next: NextFunction)=>{
try{
    const authHeader= req.headers.authorization;
    if(!authHeader || !authHeader.startsWith("Bearer")){
        return res.status(401).json({
            success: false,
            message: "Access token required"
        })
    }
    const token= authHeader.split(" ")[1];
    const secretKey= process.env.JWT_SECRET;
    if(!secretKey){
        throw new Error("JWT_SECRET is not defined in environment variables");
    
    }
    const decoded =jwt.verify(token,secretKey);
    if(typeof decoded === "string" || !decoded.userId ||!decoded.email || !decoded.role){
        return res.status(401).json({
            success: false,
            message: "Invalid token payload"
        }
    )}
    req.user= {
        userId : decoded.userId,
        email: decoded.email,
        role: decoded.role
    } 
    next();
}
catch(error){
    return res.status(401).json({
        success:false,
        message: "Invalid or expired token"
    })
}

}