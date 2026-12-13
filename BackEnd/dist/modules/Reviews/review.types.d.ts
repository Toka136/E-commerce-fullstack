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
//# sourceMappingURL=review.types.d.ts.map