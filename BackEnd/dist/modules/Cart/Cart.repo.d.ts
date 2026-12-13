import { Prisma } from "../../generated/prisma/client";
import { insertCartI } from "./Cart.types";
export declare const getCartByUserId: (userId: string, tx?: Prisma.TransactionClient) => Promise<({
    coupon: {
        code: string;
    } | null;
    items: {
        id: string;
        book: {
            id: string;
            title: string;
            coverImage: string;
            price: import("@prisma/client-runtime-utils").Decimal;
            stock: number;
        };
        quantity: number;
        priceAtPurchase: import("@prisma/client-runtime-utils").Decimal;
    }[];
} & {
    id: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
    subtotal: import("@prisma/client-runtime-utils").Decimal;
    totalAfterCoupon: import("@prisma/client-runtime-utils").Decimal;
    discountAmount: import("@prisma/client-runtime-utils").Decimal;
    couponId: string | null;
}) | null>;
export declare const insertCart: (cart: insertCartI, tx?: Prisma.TransactionClient) => Promise<{
    items: {
        id: string;
        bookId: string;
        cartId: string;
        quantity: number;
        priceAtPurchase: import("@prisma/client-runtime-utils").Decimal;
    }[];
} & {
    id: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
    subtotal: import("@prisma/client-runtime-utils").Decimal;
    totalAfterCoupon: import("@prisma/client-runtime-utils").Decimal;
    discountAmount: import("@prisma/client-runtime-utils").Decimal;
    couponId: string | null;
}>;
export declare const insertEmptyCart: (userId: string) => Promise<{
    id: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
    subtotal: import("@prisma/client-runtime-utils").Decimal;
    totalAfterCoupon: import("@prisma/client-runtime-utils").Decimal;
    discountAmount: import("@prisma/client-runtime-utils").Decimal;
    couponId: string | null;
}>;
export declare const removeProductFromCart: (userId: string, bookId: string, tx?: Prisma.TransactionClient) => Promise<{
    id: string;
    subtotal: import("@prisma/client-runtime-utils").Decimal;
}>;
export declare const removeCart: (userId: string, tx?: Prisma.TransactionClient) => Promise<{
    id: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
    subtotal: import("@prisma/client-runtime-utils").Decimal;
    totalAfterCoupon: import("@prisma/client-runtime-utils").Decimal;
    discountAmount: import("@prisma/client-runtime-utils").Decimal;
    couponId: string | null;
}>;
export declare const updateQuantity: (newCartItem: insertCartI, tx?: Prisma.TransactionClient) => Promise<{
    id: string;
    subtotal: import("@prisma/client-runtime-utils").Decimal;
}>;
export declare const addProductToCart: (cartItem: insertCartI, tx?: Prisma.TransactionClient) => Promise<{
    id: string;
    subtotal: import("@prisma/client-runtime-utils").Decimal;
}>;
export declare const addCouponToCart: (userId: string, couponId: string, discountAmount: Prisma.Decimal, totalAfterCoupon: Prisma.Decimal, tx?: Prisma.TransactionClient) => Promise<{
    id: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
    subtotal: import("@prisma/client-runtime-utils").Decimal;
    totalAfterCoupon: import("@prisma/client-runtime-utils").Decimal;
    discountAmount: import("@prisma/client-runtime-utils").Decimal;
    couponId: string | null;
}>;
export declare const removeCouponFromCart: (userId: string, totalAfterCoupon: Prisma.Decimal, tx?: Prisma.TransactionClient) => Promise<{
    id: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
    subtotal: import("@prisma/client-runtime-utils").Decimal;
    totalAfterCoupon: import("@prisma/client-runtime-utils").Decimal;
    discountAmount: import("@prisma/client-runtime-utils").Decimal;
    couponId: string | null;
}>;
//# sourceMappingURL=Cart.repo.d.ts.map