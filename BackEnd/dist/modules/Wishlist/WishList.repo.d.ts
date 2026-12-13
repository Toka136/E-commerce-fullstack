import { Prisma } from "../../generated/prisma/client";
export declare const addBookW: (bookId: string, userId: string) => Promise<{
    id: string;
    userId: string;
}>;
export declare const getWishListByUserId: (userId: string, tx?: Prisma.TransactionClient) => Promise<({
    items: {
        id: string;
        title: string;
        coverImage: string;
        author: string;
        price: import("@prisma/client-runtime-utils").Decimal;
        stock: number;
    }[];
} & {
    id: string;
    userId: string;
}) | null>;
export declare const getWishListItemsCount: (userId: string, tx?: Prisma.TransactionClient) => Promise<number | undefined>;
export declare const addEmptyWishList: (userId: string) => Promise<{
    id: string;
    userId: string;
}>;
export declare const addWishList: (userId: string, items: string[]) => Promise<{
    id: string;
    userId: string;
}>;
export declare const deleteBookW: (userId: string, bookId: string, tx?: Prisma.TransactionClient) => Promise<{
    id: string;
    userId: string;
}>;
export declare const deleteWishList: (userId: string) => Promise<{
    id: string;
    userId: string;
}>;
export declare const WHasBook: (userId: string, bookId: string, tx?: Prisma.TransactionClient) => Promise<string | null>;
//# sourceMappingURL=WishList.repo.d.ts.map