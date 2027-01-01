import * as z from "zod";
export declare const reviewSchema: z.ZodObject<{
    bookId: z.ZodString;
    rating: z.ZodNumber;
    review: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const editReviewSchema: z.ZodObject<{
    reviewId: z.ZodString;
    rating: z.ZodOptional<z.ZodNumber>;
    review: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const getReviewsQuerySchema: z.ZodObject<{
    bookId: z.ZodOptional<z.ZodString>;
    userId: z.ZodOptional<z.ZodString>;
    rating: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    currentPage: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    pageSize: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
//# sourceMappingURL=review.validation.d.ts.map