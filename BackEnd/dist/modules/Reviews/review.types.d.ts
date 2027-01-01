export interface reviewParamsI {
    bookId: string;
    rating: number;
    review?: string;
}
export interface reviewI extends reviewParamsI {
    userId: string;
}
export interface editReviewI {
    reviewId: string;
    rating?: number;
    review?: string;
}
export interface getReviewsQueryI {
    bookId?: string | undefined;
    userId?: string | undefined;
    rating?: number | undefined;
    currentPage?: number | undefined;
    pageSize?: number | undefined;
}
//# sourceMappingURL=review.types.d.ts.map