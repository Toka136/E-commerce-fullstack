import { editReviewI, getReviewsQueryI, reviewI } from "./review.types";
export declare const getReviewsS: (query: getReviewsQueryI) => Promise<{
    reviews: ({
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
    })[];
    currentPage: number;
    pageSize: number;
    totalPage: number;
    totalCount: number;
}>;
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