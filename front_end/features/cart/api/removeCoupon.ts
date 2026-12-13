import { api } from "@/axios/api"
import { CartResponse } from "../types/cart"
import { AxiosError } from "axios";

export const removeCoupon=async(couponCode:string):Promise<CartResponse>=>{
  const res=await api.patch("/cart/removeCoupon",{
    couponCode
  })
  return res.data
}
