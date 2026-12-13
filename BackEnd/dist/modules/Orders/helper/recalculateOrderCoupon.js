"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.recalculateOrderCoupon = void 0;
const client_1 = require("../../../generated/prisma/client");
const errorClass_1 = __importDefault(require("../../../utils/errorClass"));
const responseStatus_1 = require("../../../utils/responseStatus");
const Coupon_repo_1 = require("../../Coupon/Coupon.repo");
const couponvalidation_discount_1 = require("../../Coupon/utils/couponvalidation&discount");
const CouponUsage_repo_1 = require("../../CouponUsage/CouponUsage.repo");
const recalculateOrderCoupon = (userId, couponId, subtotal, tx) => __awaiter(void 0, void 0, void 0, function* () {
    const noDiscount = {
        discountAmount: new client_1.Prisma.Decimal(0),
        totalAfterCoupon: subtotal,
    };
    if (!couponId) {
        return noDiscount;
    }
    const cartCoupon = yield (0, Coupon_repo_1.getCouponById)(couponId, tx);
    if (!cartCoupon) {
        throw new errorClass_1.default("Coupon Not Found", 404, responseStatus_1.responseStatus.FAILED);
    }
    const errorMessage = (0, couponvalidation_discount_1.isCouponValidForCart)(cartCoupon, subtotal);
    if (errorMessage) {
        throw new errorClass_1.default(errorMessage, 400, responseStatus_1.responseStatus.FAILED);
    }
    const usageCount = yield (0, CouponUsage_repo_1.getCouponUsageByUserIdAndCouponId)(userId, cartCoupon.id, tx);
    if ((usageCount === null || usageCount === void 0 ? void 0 : usageCount.usageCount) >= cartCoupon.maxUsesPerUser) {
        throw new errorClass_1.default("Coupon usage limit reached", 400, responseStatus_1.responseStatus.FAILED);
    }
    return (0, couponvalidation_discount_1.calculateCouponDiscount)(subtotal, cartCoupon);
});
exports.recalculateOrderCoupon = recalculateOrderCoupon;
//# sourceMappingURL=recalculateOrderCoupon.js.map