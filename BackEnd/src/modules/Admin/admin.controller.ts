import { NextFunction, Request, Response } from "express"
import { getCardsStats } from "./admin.service"
import { sendSuccess } from "../Address/utils/requestHelpers"

export const getCards=async( req:Request,res:Response,next:NextFunction)=>{
    const data=await getCardsStats()
    sendSuccess(res,"Cards Found Successfully",data)
}