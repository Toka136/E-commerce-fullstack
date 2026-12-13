import { GetProfileResponse } from "../types/profile"
import { AxiosError } from "axios"
import { api } from "@/axios/api"

export const getUserData=async():Promise<GetProfileResponse>=>{
    const res=await api.get("profile/getProfile")
    return res.data
  
}