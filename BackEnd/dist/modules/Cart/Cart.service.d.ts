import { cartCouponI, cartI } from "./Cart.types";
import { Prisma } from "../../generated/prisma/client";
export declare const addProductInCart_S: ({ bookId, userId, quantity }: cartI, tx?: Prisma.TransactionClient) => Promise<{
    cart: {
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
    };
} | {
    couponRemoved: boolean;
    couponMessage?: never;
    message: string;
    cart?: never;
} | {
    couponMessage: string;
    couponRemoved: boolean;
    message: string;
    cart?: never;
}>;
export declare const getCartS: (userId: string) => Promise<{
    id: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
    subtotal: import("@prisma/client-runtime-utils").Decimal;
    totalAfterCoupon: import("@prisma/client-runtime-utils").Decimal;
    discountAmount: import("@prisma/client-runtime-utils").Decimal;
    couponId: string | null;
}>;
export declare const removeProductFromCartS: ({ bookId, userId }: cartI, tx?: Prisma.TransactionClient) => Promise<{
    couponRemoved: boolean;
    couponMessage?: never;
} | {
    couponMessage: string;
    couponRemoved: boolean;
}>;
export declare const updateCart_S: ({ bookId, userId, quantity }: cartI, tx?: Prisma.TransactionClient) => Promise<{
    couponRemoved: boolean;
    couponMessage?: never;
} | {
    couponMessage: string;
    couponRemoved: boolean;
}>;
export declare const addCouponToCartS: ({ userId, couponCode }: cartCouponI) => Promise<{
    cart: {
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        subtotal: import("@prisma/client-runtime-utils").Decimal;
        totalAfterCoupon: import("@prisma/client-runtime-utils").Decimal;
        discountAmount: import("@prisma/client-runtime-utils").Decimal;
        couponId: string | null;
    };
}>;
export declare const removeCouponFromCartS: (userId: string) => Promise<{
    cart: {
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        subtotal: import("@prisma/client-runtime-utils").Decimal;
        totalAfterCoupon: import("@prisma/client-runtime-utils").Decimal;
        discountAmount: import("@prisma/client-runtime-utils").Decimal;
        couponId: string | null;
    };
}>;
//# sourceMappingURL=Cart.service.d.ts.map