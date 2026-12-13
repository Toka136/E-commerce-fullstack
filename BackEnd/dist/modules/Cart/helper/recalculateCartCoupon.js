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
exports.recalculateCartCoupon = void 0;
const errorClass_1 = __importDefault(require("../../../utils/errorClass"));
const responseStatus_1 = require("../../../utils/responseStatus");
const Coupon_repo_1 = require("../../Coupon/Coupon.repo");
const couponvalidation_discount_1 = require("../../Coupon/utils/couponvalidation&discount");
const CouponUsage_repo_1 = require("../../CouponUsage/CouponUsage.repo");
const Cart_repo_1 = require("../Cart.repo");
const recalculateCartCoupon = (userId, couponId, subtotal, tx) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    // No coupon applied
    if (!couponId) {
        return {
            couponRemoved: false,
        };
    }
    const cartCoupon = yield (0, Coupon_repo_1.getCouponById)(couponId, tx);
    if (!cartCoupon) {
        throw new errorClass_1.default("Coupon Not Found", 404, responseStatus_1.responseStatus.FAILED);
    }
    // Validate coupon using the updated subtotal
    const errorMessage = (0, couponvalidation_discount_1.isCouponValidForCart)(cartCoupon, subtotal);
    if (errorMessage) {
        yield (0, Cart_repo_1.removeCouponFromCart)(userId, subtotal, tx);
        return {
            couponMessage: errorMessage,
            couponRemoved: true,
        };
    }
    const usageCount = yield (0, CouponUsage_repo_1.getCouponUsageByUserIdAndCouponId)(userId, cartCoupon.id);
    if ((_a = usageCount === null || usageCount === void 0 ? void 0 : usageCount.usageCount) !== null && _a !== void 0 ? _a : 0 >= cartCoupon.maxUsesPerUser) {
        return {
            couponMessage: "Coupon usage limit reached",
            couponRemoved: true,
        };
    }
    // Recalculate discount
    const { discountAmount, totalAfterCoupon } = (0, couponvalidation_discount_1.calculateCouponDiscount)(subtotal, cartCoupon);
    yield (0, Cart_repo_1.addCouponToCart)(userId, cartCoupon.id, discountAmount, totalAfterCoupon, tx);
    return {
        couponRemoved: false,
    };
});
exports.recalculateCartCoupon = recalculateCartCoupon;
//# sourceMappingURL=recalculateCartCoupon.js.map