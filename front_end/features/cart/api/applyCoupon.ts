import { api } from "@/axios/api"
import { CartResponse } from "../types/cart"
import { AxiosError } from "axios";

export const applyCoupon=async(couponCode:string):Promise<CartResponse>=>{
  const res=await api.patch("/cart/applyCoupon",{
    couponCode
  })
  return res.data}

