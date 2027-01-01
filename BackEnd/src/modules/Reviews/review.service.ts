import redis from "../../config/redis"
import appError from "../../utils/errorClass"
import invalidateCache from "../../utils/invalidateCache"
import { responseStatus } from "../../utils/responseStatus"
import { GetUserInfo } from "../../utils/userInfo"
import { Prisma } from "../../generated/prisma/client"
import { addRate, deleteRate, editRate } from "../Books/book.repo"
import { addReview, deleteReview, editReview, getReview, getReviewById, getReviews, getReviewsCount } from "./review.repo"
import { editReviewI, getReviewsQueryI, reviewI } from "./review.types"

export const getReviewsS=async(query:getReviewsQueryI)=>{
    const pageSize=query.pageSize ?? 10
    const currentPage=query.currentPage ?? 1
    const skip=(Math.max(currentPage,1)-1)*pageSize

    const where:Prisma.BookReviewWhereInput={}
    if(query.bookId) where.bookId=query.bookId
    if(query.userId) where.userId=query.userId
    if(query.rating!==undefined) where.rating=query.rating

    const [reviews,totalCount]=await Promise.all([
        getReviews(where,skip,pageSize),
        getReviewsCount(where),
    ])

    return {
        reviews,
        currentPage,
        pageSize,
        totalPage:Math.ceil(totalCount/pageSize),
        totalCount,
    }
}

export const addReviewS=async(userId:string,review:reviewI)=>{
    
    const existingReview=await getReview(userId,review.bookId)
    if(existingReview){
        throw new appError("Review already exists",400,responseStatus.FAILED)
    }
    review.userId=userId
    await addRate(review.bookId,review.rating)
    await addReview(review)
    await invalidateCache(`book:${review.bookId}`)
    return review
}

export const editReviewS=async(review:editReviewI)=>{
    const existingReview=await getReviewById(review.reviewId)
    if(!existingReview){
        throw new appError("Review Not Found",400,responseStatus.FAILED)
    }
    const reviewData={
        reviewId:existingReview.id.toString(),
        rating:(typeof review.rating === 'number') ? review.rating : existingReview.rating,
        // ensure review is a string (fall back to existing review or empty string)
        review: (typeof review.review === 'string') ? review.review : (existingReview.review ?? '')
    }
    if(review.rating!==undefined&&review.rating>=0){
        await editRate(existingReview.bookId.toString(),review.rating,existingReview.rating)
    }
     
    await editReview(reviewData)
     await invalidateCache(`book:${existingReview.bookId}`)
     const test = await redis.get(`book:${existingReview.bookId}`);
    return review
}
export const deleteReviewS=async(reviewId:string)=>{
    const existingReview=await getReviewById(reviewId)
      
    if(!existingReview){
        throw new appError("Review Not Found",400,responseStatus.FAILED)
    }
    await deleteRate(existingReview.bookId.toString(),existingReview.rating)
     await deleteReview(reviewId.toString())
     await invalidateCache(`book:${existingReview.bookId}`)
    return existingReview
}