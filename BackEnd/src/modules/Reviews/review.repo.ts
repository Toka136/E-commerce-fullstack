import { editReviewI, reviewI } from "./review.types"
import {prisma} from "../../config/prisma"
import { Prisma } from "../../generated/prisma/client"
export const getReview = async (userId: string, bookId: string) => {
  return prisma.bookReview.findUnique({
    where: {
      userId_bookId: {
        userId,
        bookId,
      },
    },
  });
};
export const getReviewById=async(id:string)=>{
    return await prisma.bookReview.findUnique({where:{id}})
}
export const addReview=async(review:reviewI)=>{
    return await prisma.bookReview.create({data:review})
}
export const getBookReviews=async(bookId:string)=>{
    return await prisma.bookReview.findMany({
        where:{bookId},
       
        include:{user:{select:{userName:true}}},
        orderBy: {
      createdAt: "desc",
    },
    })
  
}
export const getReviews=async(where:Prisma.BookReviewWhereInput,skip:number,take:number)=>{
    return await prisma.bookReview.findMany({
        where,
        skip,
        take,
        include:{
            user:{select:{id:true,userName:true,image:true}},
            book:{select:{id:true,title:true,coverImage:true}},
        },
        orderBy:{
            createdAt:"desc",
        },
    })
}
export const getReviewsCount=async(where:Prisma.BookReviewWhereInput)=>{
    return await prisma.bookReview.count({where})
}
export const editReview=async (reviewData:editReviewI)=>{
    const { reviewId, ...data } = reviewData;
    return await prisma.bookReview.update({where:{id:reviewId},data:data})
    
}
export const deleteReview=async(id:string)=>{
    return await prisma.bookReview.delete({where:{id}})
}