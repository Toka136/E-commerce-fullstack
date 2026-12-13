import { api } from "@/axios/api"
import {  CartUpdateResponse } from "../types/cart"
import { AxiosError } from "axios";

export const AddToCartApi=async(bookId:string,quantity?:number):Promise<CartUpdateResponse>=>{
  const res=await api.post("cart/addProductIntoCart",{
    bookId:bookId,
    quantity:quantity||1
  })
  return res.data
}

