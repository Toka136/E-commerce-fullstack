import { categoryI } from "./Category.types"
import {prisma} from "../../config/prisma"
const MAX_PAGE_SIZE=50
export const addCategory=async(category:categoryI)=>{
    const newCategory=await prisma.category.create({data:category})
    return  newCategory
}
export const getCategory=async(slug:string)=>{
    return await prisma.category.findUnique({where:{slug}})
}
export const getCategories=async(skip: number = 0, pageSize: number = 10)=>{
    const take = Math.min(Math.max(pageSize, 1), MAX_PAGE_SIZE)
    const [categories, totalCount]= await prisma.$transaction([
        prisma.category.findMany({
          skip,
          take,
        }),
        prisma.category.count(),
    ])
    return {
        categories,
        totalCount,
        totalPages: Math.ceil(totalCount / take),
    }
}
export const deleteCategory=async(id:string)=>{
    return await prisma.category.delete({where:{id}})
}
export const updateCategory=async(slug:string,description:string)=>{
    return await prisma.category.update({where:{slug},data:{description}})
    
}