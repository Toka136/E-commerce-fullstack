import { editReviewI, reviewI } from "./review.types";
import { Prisma } from "../../generated/prisma/client";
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
export declare const getReviews: (where: Prisma.BookReviewWhereInput, skip: number, take: number) => Promise<({
    user: {
        id: string;
        userName: string;
        image: string | null;
    };
    book: {
        id: string;
        title: string;
        coverImage: string;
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
export declare const getReviewsCount: (where: Prisma.BookReviewWhereInput) => Promise<number>;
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