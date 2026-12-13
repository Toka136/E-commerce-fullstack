import { GetBookResponse } from "../types/book"
import { apiServer } from "@/axios/apiServer"

export const getBookA=async(id:string):Promise<GetBookResponse>=>{
    try{
    const res=await apiServer.get(`/books/getBook/${id}`)
    return res.data
    }catch (err){
        throw err
    }

}