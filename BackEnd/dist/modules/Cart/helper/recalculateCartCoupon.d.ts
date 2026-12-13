import { Prisma } from "../../../generated/prisma/client";
export declare const recalculateCartCoupon: (userId: string, couponId: string | null, subtotal: Prisma.Decimal, tx: Prisma.TransactionClient) => Promise<{
    couponRemoved: boolean;
    couponMessage?: never;
} | {
    couponMessage: string;
    couponRemoved: boolean;
}>;
//# sourceMappingURL=recalculateCartCoupon.d.ts.map