import { Request, Response, NextFunction } from "express";
import { addReviewS, deleteReviewS, editReviewS, getReviewsS } from "./review.service";
import { getReviewsQuerySchema } from "./review.validation";
import appError from "../../utils/errorClass";
import { responseStatus } from "../../utils/responseStatus";
export const getReviewsC=async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const parsed=getReviewsQuerySchema.safeParse(req.query)
        if(!parsed.success){
            const issue=parsed.error.issues[0]
            const msg=issue ? `${issue.path.join(".")} ${issue.message}`.trim() : "Invalid query parameters"
            throw new appError(msg,400,responseStatus.ERROR)
        }
        const result=await getReviewsS(parsed.data)
        res.status(200).json({
            status:"success",
            message:"Reviews Found Successfully",
            data:result
        })
    }catch(err){
        next(err)
    }
}
export const addReviewC=async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const accessToken=req.cookies.accessToken
        if(!accessToken){
            throw new appError("You are not logged in",401,responseStatus.FAILED)
        }
        const result=await addReviewS(req.user?.id.toString()??"",req.body)
        res.status(200).json({
            status:"success",
            message:"Review Added Successfully",
            data:result
        })
    }catch(err){
        next(err)
    }
}
export const editReviewC=async(req:Request,res:Response,next:NextFunction)=>{
    try{
       
        const result=await editReviewS(req.body)
        res.status(200).json({
            status:"success",
            message:"Review Updated Successfully",
            data:result
        })
    }catch(err){
        next(err)
    }
}
export const deleteReviewC=async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const result=await deleteReviewS(req.body.reviewId)
        res.status(200).json({
            status:"success",
            message:"Review Deleted Successfully",
            data:result
        })
    }catch(err){
        next(err)
    }
}