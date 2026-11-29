import { apiServer } from "@/axios/apiServer"
import { GetCategoriesResponse } from "@/features/categoriesManagment/types/categories"

export const getCategoriesA=async({pageSize,currentPage}:{pageSize?:string,currentPage?:string}):Promise<GetCategoriesResponse>=>{
    const res=await apiServer.get(`/category/getCategories`,{
        params:{pageSize:pageSize??"5",currentPage:currentPage??1}
    })
    return res.data

}