import { api } from "@/axios/api"
import {  CartUpdateResponse } from "../types/cart"
import { AxiosError } from "axios";

export const RemoveFromCartApi=async(bookId:string):Promise<CartUpdateResponse>=>{
  const res=await api.patch("/cart/removeProductFromCart",{
    bookId:bookId,
  })
  return res.data
}
