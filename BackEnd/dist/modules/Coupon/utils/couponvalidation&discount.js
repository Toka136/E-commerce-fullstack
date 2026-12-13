"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isCouponValidForCart = exports.calculateCouponDiscount = void 0;
const client_1 = require("../../../generated/prisma/client");
const calculateCouponDiscount = (subtotal, coupon) => {
    let discountAmount = new client_1.Prisma.Decimal(coupon.discount);
    if (coupon.type === "PERCENTAGE") {
        discountAmount = subtotal
            .mul(coupon.discount)
            .div(100);
    }
    if (discountAmount.greaterThan(subtotal)) {
        discountAmount = subtotal;
    }
    discountAmount = discountAmount.toDecimalPlaces(2);
    const totalAfterCoupon = subtotal.sub(discountAmount);
    return {
        discountAmount,
        totalAfterCoupon,
    };
};
exports.calculateCouponDiscount = calculateCouponDiscount;
const isCouponValidForCart = (coupon, subtotal) => {
    const now = new Date();
    if (!coupon.isActive) {
        return "Coupon can't be applied :  Coupon is not active";
    }
    if (coupon.startDate > now) {
        return "Coupon can't be applied :  Coupon is not available yet";
    }
    if (coupon.endDate < now) {
        return "Coupon can't be applied :  Coupon is expired";
    }
    const isAmountValid = subtotal.greaterThanOrEqualTo(coupon.minAmount) &&
        (coupon.maxAmount.equals(0) ||
            subtotal.lessThanOrEqualTo(coupon.maxAmount));
    if (!isAmountValid) {
        return "Coupon can't be applied : Invalid Cart Amount";
    }
    if (coupon.useCount >= coupon.maxUses) {
        return "Coupon can't be applied : Coupon usage limit reached";
    }
    return "";
};
exports.isCouponValidForCart = isCouponValidForCart;
//# sourceMappingURL=couponvalidation&discount.js.map