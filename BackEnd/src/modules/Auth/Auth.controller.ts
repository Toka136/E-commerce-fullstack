import { NextFunction, Request, Response } from "express";
import { S_login, S_refreshToken, S_register } from "./Auth.service";
import appError from "../../utils/errorClass";
import { responseStatus } from "../../utils/responseStatus";
import { setAuthCookies } from "./utils/authCookies";
import { sendSuccess } from "../Address/utils/requestHelpers";
export const C_register=async(req:Request,res:Response)=>{
  

    const user=await S_register(req.body,req.file)
    sendSuccess(res, "User Created Successfully", user,201)
    
    
}
export const C_login=async(req:Request,res:Response)=>{
        const user=await S_login(req.body)
         setAuthCookies(res, user)
          sendSuccess(res, "User Logged In Successfully", user)
        
   
    }
    export const C_logout=async(req:Request,res:Response)=>{
       
            res.clearCookie("accessToken")
            res.clearCookie("refreshToken")
             sendSuccess(res, "User Logged Out Successfully")
           
       
    }
    export const C_refreshToken=async(req:Request,res:Response)=>{
            const user=await S_refreshToken(req.cookies.refreshToken)
            setAuthCookies(res, user)
             sendSuccess(res, "token  refreshed Successfully",user)
          
        }
export const C_authMe=async(req:Request,res:Response)=>{

        if(!req.user)
        {
            throw new appError("You are not logged in",401,responseStatus.FAILED)
        }
         sendSuccess(res, "User Found Successfully",req.user)
        
    
}
