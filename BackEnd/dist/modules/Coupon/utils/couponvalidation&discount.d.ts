import { Coupon, Prisma } from "../../../generated/prisma/client";
export declare const calculateCouponDiscount: (subtotal: Prisma.Decimal, coupon: Coupon) => {
    discountAmount: import("@prisma/client-runtime-utils").Decimal;
    totalAfterCoupon: import("@prisma/client-runtime-utils").Decimal;
};
export declare const isCouponValidForCart: (coupon: Coupon, subtotal: Prisma.Decimal) => "" | "Coupon can't be applied :  Coupon is not active" | "Coupon can't be applied :  Coupon is not available yet" | "Coupon can't be applied :  Coupon is expired" | "Coupon can't be applied : Invalid Cart Amount" | "Coupon can't be applied : Coupon usage limit reached";
//# sourceMappingURL=couponvalidation&discount.d.ts.map