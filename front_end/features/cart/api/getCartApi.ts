import { api } from "@/axios/api"
import { CartResponse } from "../types/cart"
import { AxiosError } from "axios";

export const getCartApi=async():Promise<CartResponse>=>{
  const res=await api.get("/cart/getCart")
  return res.data
}
 
