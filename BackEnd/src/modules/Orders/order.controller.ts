import { NextFunction, Request, Response } from "express"
import appError from "../../utils/errorClass"
import { responseStatus } from "../../utils/responseStatus"
import { cancelOrderS, changeOrderStatusS, createOrderS, getOrderS, getOrdersS } from "./order.service"
import { payOrderS } from "../Payment/payment.service"
import { providers } from "../Payment/paymentProvider"
import { fail } from "./helper/paymentValidation"

export const createOrderC=async(req:Request,res:Response,next:NextFunction)=>{
    try{
   const id=req.user?.id.toString()
   if(!id){
    throw new appError("You are not logged in",401,responseStatus.FAILED)
   }
   const  idempotencyKey = req.headers["idempotency-key"];
   console.log("idempotencyKey",idempotencyKey)
   if (typeof idempotencyKey !== "string" || !idempotencyKey.trim()) {
  throw new appError(
    "Idempotency-Key is required",
    400,
    responseStatus.FAILED
  );
}
   console.log("req.body",req.body)
   const order=await createOrderS(id,req.body.address,req.body.paymentMethod,idempotencyKey)
   res.status(200).json({
    status:"success",
    message:"Order Created Successfully",
    data:order
   })}catch(err){
    next(err)
   }
}

export const payOrderC=async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const id=Array.isArray(req.params.id)?req.params.id[0]:req.params.id
        const userId=req.user?.id
        if(!id||!userId){
            throw new appError("id and userId is required",400,responseStatus.FAILED)
        }
          const name = req.body.provider ?? "FAWATERAK";
        const provider=providers[name] ?? fail("Unsupported payment provider", 400);
        
        const result=await payOrderS(provider)(id,req.body.onlinePaymentMethod,userId)
        res.status(200).json({
            status:"success",
            message:"initiate Order payment Successfully",
            data:result
        })
    }catch(err){
        next(err)
    }
}
export const getOrdersC=async(req:Request,res:Response,next:NextFunction)=>{
    try{
     
        const id=req.user?.id.toString()
        if(!id){
            throw new appError("You are not logged in",401,responseStatus.FAILED)
        }
        if(!req.user){
            throw new appError("You are not logged in",401,responseStatus.FAILED)
        }
        const orders=await getOrdersS(id,req.user?.role,req.query)
        res.status(200).json({
            status:"success",
            message:"Orders Found Successfully",
            data:orders
        })
    }catch(err){
        next(err)
    }
}
export const getOrderC=async(req:Request,res:Response,next:NextFunction)=>{
    try{
       
        if(!req.user){
            throw new appError("You are not logged in",401,responseStatus.FAILED)
        }
        const id=Array.isArray(req.params.id)?req.params.id[0]:req.params.id
        if(!id){
            throw new appError("id is required",400,responseStatus.FAILED)
        }
         const userId=req.user?.id.toString()
        const order=await getOrderS(id,userId,req.user?.role)
        res.status(200).json({
            status:"success",
            message:"Orders Found Successfully",
            data:order
        })
    }catch(err){
        next(err)
    }
}
export const changeOrderStatusC=async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const orderId=Array.isArray(req.params.id)?req.params.id[0]:req.params.id
        const status=req.body.status
        if(!orderId||!status){
            throw new appError("id and status is required",400,responseStatus.FAILED)
        }
        const result=await changeOrderStatusS(orderId,status)
        res.status(200).json({
            status:"success",
            message:"Order Status Changed Successfully",
            data:result
        })
    }catch(err){
        next(err)
    }
}
export const cancelOrderC=async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const orderId=Array.isArray(req.params.id)?req.params.id[0]:req.params.id
        if(!orderId){
            throw new appError("id is required",400,responseStatus.FAILED)
        }
        const result=await cancelOrderS(orderId)
        res.status(200).json({
            status:"success",
            message:"Order Cancelled Successfully",
            data:result
        })
    }catch(err){
        next(err)
    }
}