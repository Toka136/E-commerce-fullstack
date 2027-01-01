import * as z from "zod"
export const reviewSchema=z.object({
    bookId:z.string(),
    rating:z.number().max(5).min(0),
    review:z.string().optional()
})
export const editReviewSchema=z.object({
    reviewId:z.string(),
    rating:z.number().optional(),
    review:z.string().optional()
})
export const getReviewsQuerySchema=z.object({
    bookId:z.string().min(1).optional(),
    userId:z.string().min(1).optional(),
    rating:z.coerce.number().int().min(0).max(5).optional(),
    currentPage:z.coerce.number().int().min(1).default(1),
    pageSize:z.coerce.number().int().min(1).max(50).default(10)
})