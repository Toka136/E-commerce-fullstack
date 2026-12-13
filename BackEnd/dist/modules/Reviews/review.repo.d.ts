import { editReviewI, reviewI } from "./review.types";
export declare const getReview: (userId: string, bookId: string) => Promise<{
    id: string;
    userId: string;
    createdAt: Date;
    bookId: string;
    rating: number;
    review: string | null;
    updatedAt: Date;
} | null>;
export declare const getReviewById: (id: string) => Promise<{
    id: string;
    userId: string;
    createdAt: Date;
    bookId: string;
    rating: number;
    review: string | null;
    updatedAt: Date;
} | null>;
export declare const addReview: (review: reviewI) => Promise<{
    id: string;
    userId: string;
    createdAt: Date;
    bookId: string;
    rating: number;
    review: string | null;
    updatedAt: Date;
}>;
export declare const getBookReviews: (bookId: string) => Promise<({
    user: {
        userName: string;
    };
} & {
    id: string;
    userId: string;
    createdAt: Date;
    bookId: string;
    rating: number;
    review: string | null;
    updatedAt: Date;
})[]>;
export declare const editReview: (reviewData: editReviewI) => Promise<{
    id: string;
    userId: string;
    createdAt: Date;
    bookId: string;
    rating: number;
    review: string | null;
    updatedAt: Date;
}>;
export declare const deleteReview: (id: string) => Promise<{
    id: string;
    userId: string;
    createdAt: Date;
    bookId: string;
    rating: number;
    review: string | null;
    updatedAt: Date;
}>;
//# sourceMappingURL=review.repo.d.ts.map