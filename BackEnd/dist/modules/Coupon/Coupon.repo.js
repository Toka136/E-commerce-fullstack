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
Object.defineProperty(exports, "__esModule", { value: true });
exports.useCoupon = exports.activateCoupon = exports.deactivateCoupon = exports.deleteCoupon = exports.decrementCouponUses = exports.editCoupon = exports.getCoupons = exports.getCouponById = exports.getCouponByCode = exports.addCoupon = void 0;
const prisma_1 = require("../../config/prisma");
const MAX_PAGE_SIZE = 50;
const addCoupon = (coupon) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.coupon.create({ data: coupon });
});
exports.addCoupon = addCoupon;
const getCouponByCode = (code) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.coupon.findUnique({ where: { code } });
});
exports.getCouponByCode = getCouponByCode;
const getCouponById = (couponId_1, ...args_1) => __awaiter(void 0, [couponId_1, ...args_1], void 0, function* (couponId, tx = prisma_1.prisma) {
    return yield tx.coupon.findUnique({ where: { id: couponId } });
});
exports.getCouponById = getCouponById;
const getCoupons = (...args_1) => __awaiter(void 0, [...args_1], void 0, function* (skip = 1, pageSize = 10, isActive) {
    const where = isActive === "all"
        ? {}
        : { isActive: isActive === "true" };
    const take = Math.min(Math.max(pageSize, 1), MAX_PAGE_SIZE);
    const [coupons, totalCount] = yield prisma_1.prisma.$transaction([
        prisma_1.prisma.coupon.findMany({
            where,
            skip,
            take
        }),
        prisma_1.prisma.coupon.count({ where })
    ]);
    return {
        coupons,
        totalCount,
        totalPages: Math.ceil(totalCount / take)
    };
});
exports.getCoupons = getCoupons;
const editCoupon = (couponId, coupon) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.coupon.update({ where: { id: couponId }, data: coupon });
});
exports.editCoupon = editCoupon;
const decrementCouponUses = (couponId, tx) => __awaiter(void 0, void 0, void 0, function* () {
    return yield tx.coupon.update({ where: { id: couponId, useCount: { gt: 0 } }, data: { useCount: { decrement: 1 } } });
});
exports.decrementCouponUses = decrementCouponUses;
const deleteCoupon = (couponId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.coupon.delete({ where: { id: couponId } });
});
exports.deleteCoupon = deleteCoupon;
const deactivateCoupon = (couponId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.coupon.update({ where: { id: couponId }, data: { isActive: false } });
});
exports.deactivateCoupon = deactivateCoupon;
const activateCoupon = (couponId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.coupon.update({ where: { id: couponId }, data: { isActive: true } });
});
exports.activateCoupon = activateCoupon;
const useCoupon = (couponId, tx) => __awaiter(void 0, void 0, void 0, function* () {
    const coupon = yield tx.coupon.findUnique({
        where: { id: couponId },
        select: { maxUses: true },
    });
    if (!coupon)
        return null;
    const result = yield tx.coupon.updateMany({
        where: {
            id: couponId,
            isActive: true,
            useCount: {
                lt: coupon.maxUses,
            },
        },
        data: {
            useCount: {
                increment: 1,
            },
        },
    });
    if (result.count === 0)
        return null;
    return tx.coupon.findUnique({
        where: { id: couponId },
    });
});
exports.useCoupon = useCoupon;
//# sourceMappingURL=Coupon.repo.js.map