import { useMutation } from "@tanstack/react-query"
import {  editReviewAProps } from "../types/review"
import { AxiosError } from "axios"
import { toast } from "react-toastify"
import { editReviewA } from "../api/editReview"
import { useRouter } from "next/navigation"

export const useEditReview=()=>{
    const router=useRouter()
    return useMutation({
        mutationFn:(data:editReviewAProps)=>editReviewA(data),
        
        onSuccess:()=>{
            router.refresh()
        }
    })
}