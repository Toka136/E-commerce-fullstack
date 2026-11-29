import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"
import { toast } from "react-toastify"
import { deleteReviewA } from "../api/deleteReview"
import { useRouter } from "next/navigation"

export const useDeleteReview=()=>{
       const router=useRouter()
    return useMutation({
        mutationFn:(reviewId:string)=>deleteReviewA(reviewId),
       
        onSuccess:()=>{
            router.refresh()
        }
    })
}