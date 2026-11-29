import { api } from "@/axios/api"
import {  CartUpdateResponse } from "../types/cart"
import { AxiosError } from "axios";

export const updateCart=async(bookId:string,quantity?:number):Promise<CartUpdateResponse>=>{
  const res=await api.post("cart/updateCart",{
    bookId:bookId,
    quantity:quantity||1
  })
  return res.data
}
