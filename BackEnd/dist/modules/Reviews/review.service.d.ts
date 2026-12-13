import { editReviewI, reviewI } from "./review.types";
export declare const addReviewS: (userId: string, review: reviewI) => Promise<reviewI>;
export declare const editReviewS: (review: editReviewI) => Promise<editReviewI>;
export declare const deleteReviewS: (reviewId: string) => Promise<{
    id: string;
    userId: string;
    createdAt: Date;
    bookId: string;
    rating: number;
    review: string | null;
    updatedAt: Date;
}>;
//# sourceMappingURL=review.service.d.ts.map