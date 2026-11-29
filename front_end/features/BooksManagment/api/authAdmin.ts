import { api } from "@/axios/api"
import { GetProfileResponse } from "@/features/profile/types/profile"
import { AxiosError } from "axios"

export const authAdmin=async():Promise<GetProfileResponse>=>{
    const res=await api.get("profile/getProfile")
    return res.data
 
}