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
exports.activateCouponS = exports.deactivateCouponS = exports.deleteCouponS = exports.editCouponS = exports.getCouponsS = exports.getCouponS = exports.addCouponS = void 0;
const client_1 = require("../../generated/prisma/client");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const Coupon_repo_1 = require("./Coupon.repo");
const addCouponS = (coupon) => __awaiter(void 0, void 0, void 0, function* () {
    const existingCoupon = yield (0, Coupon_repo_1.getCouponByCode)(coupon.code);
    if (existingCoupon) {
        throw new errorClass_1.default("Coupon Already Exists", 400, responseStatus_1.responseStatus.FAILED);
    }
    return yield (0, Coupon_repo_1.addCoupon)(coupon);
});
exports.addCouponS = addCouponS;
const getCouponS = (code) => __awaiter(void 0, void 0, void 0, function* () {
    const coupon = yield (0, Coupon_repo_1.getCouponByCode)(code);
    if (!coupon) {
        throw new errorClass_1.default("Coupon Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    return coupon;
});
exports.getCouponS = getCouponS;
const getCouponsS = (query) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const pageSize = query.pageSize ? parseInt(query.pageSize) : 4;
    const currentPage = query.currentPage ? parseInt(query.currentPage) : 1;
    const skip = (Math.max(currentPage, 1) - 1) * pageSize;
    const response = yield (0, Coupon_repo_1.getCoupons)(skip, pageSize, (_a = query.isActive) !== null && _a !== void 0 ? _a : "all");
    return Object.assign(Object.assign({}, response), { currentPage });
});
exports.getCouponsS = getCouponsS;
const editCouponS = (couponId, coupon) => __awaiter(void 0, void 0, void 0, function* () {
    const existingCoupon = yield (0, Coupon_repo_1.getCouponById)(couponId);
    if (!existingCoupon) {
        throw new errorClass_1.default("Coupon Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    if (existingCoupon.useCount > 0) {
        throw new errorClass_1.default("Coupon Already Used please create a new one", 400, responseStatus_1.responseStatus.FAILED);
    }
    const filteredCoupon = Object.fromEntries(Object.entries(coupon).filter(([_, value]) => value !== undefined));
    const updatedCoupon = Object.assign(Object.assign({}, existingCoupon), filteredCoupon);
    const discount = new client_1.Prisma.Decimal(updatedCoupon.discount);
    if (updatedCoupon.type === "PERCENTAGE" &&
        discount.greaterThan(90)) {
        throw new errorClass_1.default("Percentage discount cannot exceed 90%", 400, responseStatus_1.responseStatus.FAILED);
    }
    // Date validation
    if (updatedCoupon.endDate <= updatedCoupon.startDate) {
        throw new errorClass_1.default("End date must be after start date", 400, responseStatus_1.responseStatus.FAILED);
    }
    const minAmount = new client_1.Prisma.Decimal(updatedCoupon.minAmount);
    const maxAmount = new client_1.Prisma.Decimal(updatedCoupon.maxAmount);
    if (maxAmount.lessThan(minAmount))
        throw new errorClass_1.default("Max amount cannot be less than min amount", 400, responseStatus_1.responseStatus.FAILED);
    return yield (0, Coupon_repo_1.editCoupon)(couponId, coupon);
});
exports.editCouponS = editCouponS;
const deleteCouponS = (couponId) => __awaiter(void 0, void 0, void 0, function* () {
    const existingCoupon = yield (0, Coupon_repo_1.getCouponById)(couponId);
    if (!existingCoupon) {
        throw new errorClass_1.default("Coupon Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    if (existingCoupon.useCount > 0) {
        throw new errorClass_1.default("Coupon Already Used please deactivate it", 400, responseStatus_1.responseStatus.FAILED);
    }
    return yield (0, Coupon_repo_1.deleteCoupon)(couponId);
});
exports.deleteCouponS = deleteCouponS;
const deactivateCouponS = (couponId) => __awaiter(void 0, void 0, void 0, function* () {
    const existingCoupon = yield (0, Coupon_repo_1.getCouponById)(couponId);
    if (!existingCoupon) {
        throw new errorClass_1.default("Coupon Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    if (!existingCoupon.isActive) {
        throw new errorClass_1.default("Coupon Already Deactivated", 400, responseStatus_1.responseStatus.FAILED);
    }
    return yield (0, Coupon_repo_1.deactivateCoupon)(couponId);
});
exports.deactivateCouponS = deactivateCouponS;
const activateCouponS = (couponId) => __awaiter(void 0, void 0, void 0, function* () {
    const existingCoupon = yield (0, Coupon_repo_1.getCouponById)(couponId);
    if (!existingCoupon) {
        throw new errorClass_1.default("Coupon Not Found", 404, responseStatus_1.responseStatus.FAILED);
    }
    if (existingCoupon.isActive) {
        throw new errorClass_1.default("Coupon Already Activated", 400, responseStatus_1.responseStatus.FAILED);
    }
    const now = new Date();
    if (existingCoupon.endDate <= now) {
        throw new errorClass_1.default("Coupon is expired", 400, responseStatus_1.responseStatus.FAILED);
    }
    if (existingCoupon.startDate > now) {
        throw new errorClass_1.default("Coupon is not available yet", 400, responseStatus_1.responseStatus.FAILED);
    }
    if (existingCoupon.maxUses !== null &&
        existingCoupon.useCount >= existingCoupon.maxUses) {
        throw new errorClass_1.default("Coupon usage limit reached", 400, responseStatus_1.responseStatus.FAILED);
    }
    return yield (0, Coupon_repo_1.activateCoupon)(couponId);
});
exports.activateCouponS = activateCouponS;
//# sourceMappingURL=Coupon.service.js.map