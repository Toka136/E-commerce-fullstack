import { api } from "@/axios/api"
import { CartResponse } from "../types/cart"
import { AxiosError } from "axios";
import { apiServer } from "@/axios/apiServer";

export const getCartServer=async():Promise<CartResponse>=>{
  const res=await apiServer.get("/cart/getCart")
  return res.data
}
