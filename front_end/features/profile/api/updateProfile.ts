import {  updateProfile } from "../types/profile"
import { AxiosError } from "axios"
import { api } from "@/axios/api"

export const updateProfileApi=async(data:updateProfile)=>{
        const formData=new FormData()
        formData.append("userName",data.userName)
        data.image&&formData.append("image",data.image)
        data.phoneNumber&&formData.append("phoneNumber",data.phoneNumber)
    const res=await api.patch("profile/updateProfile",formData)
    return res.data
   
}