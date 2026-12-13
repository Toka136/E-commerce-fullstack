import slugify  from "slugify";
import { addCategory, deleteCategory, getCategories, getCategory, updateCategory } from "./Category.repo"
import { categoryI, categoryQueryI } from "./Category.types"
import { responseStatus } from "../../utils/responseStatus";
import appError from "../../utils/errorClass";
import { getBooksbyCategory } from "../Books/book.repo";
// import { getBooksbyCategory } from "../Books/book.repo";

export const addCategoryS=async(category:categoryI)=>{
    const slug=slugify(category.name, {
    lower: true,
    strict: true
    });
    const categoryExist=await getCategory(slug)
    if(categoryExist){
        throw new appError("Category Already Exist",400,responseStatus.FAILED)
    }
    category.slug=slug
    const newCategory=await addCategory(category)
    return  newCategory
}
export const getCategoryS=async(slug:string)=>{
    const category= await getCategory(slug)
    if(!category){
        throw new appError("Category Not Found",400,responseStatus.FAILED)
    }
    return category
}
export const getCategoriesS=async(query:categoryQueryI)=>{
     const pageSize=query.pageSize?parseInt(query.pageSize):4
    const currentPage=Math.max((query.currentPage?parseInt(query.currentPage):1),1)
     const skip=(currentPage - 1) * pageSize
    const response=await getCategories(skip,pageSize)
    return {
        ...response,
        currentPage
    }
}
export const deleteCategoryS=async(id:string)=>{
    const products=await getBooksbyCategory(id)
    if(products.length>0){
        throw new appError("Category Has Products",400,responseStatus.FAILED)
    }
    else{
         await deleteCategory(id)
    }
}
export const updateCategoryS=async(slug:string,description:string)=>{
    const categoryExist=await getCategory(slug)
    if(!categoryExist){
        throw new appError("Category Not Found",400,responseStatus.FAILED)
    }
    const newCategory=await updateCategory(slug,description)
    return newCategory
}