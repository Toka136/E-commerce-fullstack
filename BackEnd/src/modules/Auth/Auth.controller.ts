import { NextFunction, Request, Response } from "express";
import { S_login, S_refreshToken, S_register } from "./Auth.service";
import appError from "../../utils/errorClass";
import { responseStatus } from "../../utils/responseStatus";
import { setAuthCookies } from "./utils/authCookies";
export const C_register=async(req:Request,res:Response,next:NextFunction)=>{
  
    try{

    const user=await S_register(req.body,req.file)
  
    res.status(201).json({
        status:"success",
        message:"User Created Successfully",
        data:user
    })
    }catch(err){
        next(err)
    }
}
export const C_login=async(req:Request,res:Response,next:NextFunction)=>{
        const user=await S_login(req.body)
         setAuthCookies(res, user)
        res.status(200).json({
            status:"success",
            message:"User Logged In Successfully",
            data:user
        })
   
    }
    export const C_logout=async(req:Request,res:Response,next:NextFunction)=>{
       
            res.clearCookie("accessToken")
            res.clearCookie("refreshToken")
            res.status(200).json({
                status:"success",
                message:"User Logged Out Successfully"
            })
       
    }
    export const C_refreshToken=async(req:Request,res:Response,next:NextFunction)=>{
            const user=await S_refreshToken(req.cookies.refreshToken)
            setAuthCookies(res, user)
            res.status(200).json({
                status:"success",
                message:"token  refreshed Successfully",
                data:user
            })
        }
export const C_authMe=async(req:Request,res:Response,next:NextFunction)=>{

        if(!req.user)
        {
            throw new appError("You are not logged in",401,responseStatus.FAILED)
        }
        res.status(200).json({
            status:"success",
            message:"User Found Successfully",
            data:req.user
        })
    
}
