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
exports.decrementCouponUsage = exports.addCouponUsage = exports.getCouponUsageByUserIdAndCouponId = void 0;
const prisma_1 = require("../../config/prisma");
const client_1 = require("../../generated/prisma/client");
const getCouponUsageByUserIdAndCouponId = (userId_1, couponId_1, ...args_1) => __awaiter(void 0, [userId_1, couponId_1, ...args_1], void 0, function* (userId, couponId, tx = prisma_1.prisma) {
    return yield tx.couponUsage.findUnique({ where: {
            couponId_userId: {
                couponId,
                userId,
            },
        }
    });
});
exports.getCouponUsageByUserIdAndCouponId = getCouponUsageByUserIdAndCouponId;
const addCouponUsage = (couponId, userId, maxUsesPerUser, tx) => __awaiter(void 0, void 0, void 0, function* () {
    const existingUsage = yield tx.couponUsage.findUnique({
        where: {
            couponId_userId: {
                couponId,
                userId,
            },
        },
    });
    if (!existingUsage) {
        try {
            yield tx.couponUsage.create({
                data: {
                    couponId,
                    userId,
                    usageCount: 1,
                },
            });
            return true;
        }
        catch (error) {
            // Concurrent create: another request may have created it.
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === "P2002") {
                // Continue to atomic update below.
            }
            else {
                throw error;
            }
        }
    }
    const result = yield tx.couponUsage.updateMany({
        where: {
            couponId,
            userId,
            usageCount: {
                lt: maxUsesPerUser,
            },
        },
        data: {
            usageCount: {
                increment: 1,
            },
        },
    });
    return result.count === 1;
});
exports.addCouponUsage = addCouponUsage;
const decrementCouponUsage = (couponId, userId, tx) => __awaiter(void 0, void 0, void 0, function* () {
    return yield tx.couponUsage.updateMany({
        where: { couponId, userId, usageCount: { gt: 0 } },
        data: { usageCount: { decrement: 1 } }
    });
});
exports.decrementCouponUsage = decrementCouponUsage;
//# sourceMappingURL=CouponUsage.repo.js.map