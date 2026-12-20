import { NextFunction, Request, Response } from "express";
import appError from "../../utils/errorClass";
import { responseStatus } from "../../utils/responseStatus";
import { addAddressS, deleteAddressS, getAddressesS, getAddressS, setAddressDefaultS, updateAddressS } from "./Address.service";
import { getParam, getUserId, sendSuccess } from "./utils/requestHelpers";

export const addAddressC = async (req: Request, res: Response) => {
  const newAddress = await addAddressS(req.body, getUserId(req))
  sendSuccess(res, "Address Added Successfully", newAddress, 201)
}

export const getAddressesC = async (req: Request, res: Response) => {
  sendSuccess(res, "Addresses Found Successfully", await getAddressesS(getUserId(req)))
}
export const getAddressC=async(req:Request,res:Response,next:NextFunction)=>{

        const address=await getAddressS(getParam(req, "addressId"))
        sendSuccess(res, "Address Found Successfully", address)
    
}
export const updateAddressC=async(req:Request,res:Response,next:NextFunction)=>{

        const address=req.body
        
        const newAddress=await updateAddressS(getParam(req,"addressId"),address)
         sendSuccess(res, "Address Updated Successfully", address)
       
}
export const deleteAddressC = async (req: Request, res: Response) => {
  const deleted = await deleteAddressS(getParam(req, "addressId"))
  sendSuccess(res, "Address Deleted Successfully", deleted)
}
export const setAddressDefaultC=async(req:Request,res:Response,next:NextFunction)=>{
      
        const newAddress=await setAddressDefaultS(getUserId(req),getParam(req, "addressId"))
         sendSuccess(res, "Address Set as Default Successfully", newAddress)
     
}
