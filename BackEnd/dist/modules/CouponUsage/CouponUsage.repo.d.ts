import { Prisma } from "../../generated/prisma/client";
export declare const getCouponUsageByUserIdAndCouponId: (userId: string, couponId: string, tx?: Prisma.TransactionClient) => Promise<{
    id: string;
    userId: string;
    couponId: string;
    usageCount: number;
} | null>;
export declare const addCouponUsage: (couponId: string, userId: string, maxUsesPerUser: number, tx: Prisma.TransactionClient) => Promise<boolean>;
export declare const decrementCouponUsage: (couponId: string, userId: string, tx: Prisma.TransactionClient) => Promise<Prisma.BatchPayload>;
//# sourceMappingURL=CouponUsage.repo.d.ts.map