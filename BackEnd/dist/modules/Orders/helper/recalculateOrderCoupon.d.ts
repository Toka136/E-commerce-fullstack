import { Prisma } from "../../../generated/prisma/client";
export declare const recalculateOrderCoupon: (userId: string, couponId: string | null, subtotal: Prisma.Decimal, tx: Prisma.TransactionClient) => Promise<{
    discountAmount: Prisma.Decimal;
    totalAfterCoupon: Prisma.Decimal;
}>;
//# sourceMappingURL=recalculateOrderCoupon.d.ts.map