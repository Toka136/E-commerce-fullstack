export declare const getWishListS: (userId: string) => Promise<{
    id: string;
    userId: string;
}>;
export declare const addBookWishListS: (userId: string, bookId: string) => Promise<string>;
export declare const deleteBookWS: (userId: string, bookId: string) => Promise<string>;
export declare const moveToCartS: (userId: string, bookId: string) => Promise<string>;
//# sourceMappingURL=WishList.service.d.ts.map