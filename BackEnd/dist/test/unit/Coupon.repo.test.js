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
const vitest_1 = require("vitest");
const MAX_PAGE_SIZE = 50;
// Mock Prisma methods
const { mockCreate, mockFindUnique, mockFindMany, mockUpdate, mockDelete, mockCount, mockPrisma, } = vitest_1.vi.hoisted(() => ({
    mockCreate: vitest_1.vi.fn(),
    mockFindUnique: vitest_1.vi.fn(),
    mockFindMany: vitest_1.vi.fn(),
    mockUpdate: vitest_1.vi.fn(),
    mockDelete: vitest_1.vi.fn(),
    mockCount: vitest_1.vi.fn(),
    mockPrisma: {
        $transaction: vitest_1.vi.fn()
    }
}));
vitest_1.vi.mock("../../config/prisma", () => ({
    prisma: {
        coupon: {
            create: mockCreate,
            findUnique: mockFindUnique,
            findMany: mockFindMany,
            update: mockUpdate,
            delete: mockDelete,
            count: mockCount
        },
        $transaction: mockPrisma.$transaction
    },
}));
const Coupon_repo_1 = require("../../modules/Coupon/Coupon.repo");
// Test data
const couponId = "coupon-123";
const couponData = {
    id: couponId,
    code: "SUMMER20",
    type: "FIXED",
    discount: 20,
    minAmount: 50,
    maxAmount: 500,
    maxUses: 100,
    useCount: 5,
    maxUsesPerUser: 2,
    isActive: true,
    startDate: new Date("2026-01-01"),
    endDate: new Date("2027-01-01"),
};
const newCoupon = {
    code: "SUMMER20",
    type: "FIXED",
    discount: 20,
    minAmount: 50,
    maxAmount: 500,
    maxUses: 100,
    maxUsesPerUser: 2,
    startDate: new Date("2026-01-01"),
    endDate: new Date("2027-01-01"),
};
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
});
// =====================================
// addCoupon
// =====================================
(0, vitest_1.describe)("addCoupon", () => {
    (0, vitest_1.it)("should create a coupon successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        mockCreate.mockResolvedValue(couponData);
        const result = yield (0, Coupon_repo_1.addCoupon)(newCoupon);
        (0, vitest_1.expect)(mockCreate).toHaveBeenCalledWith({
            data: newCoupon,
        });
        (0, vitest_1.expect)(result).toEqual(couponData);
    }));
    (0, vitest_1.it)("should pass repository error if creating coupon fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Create Failed");
        mockCreate.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_repo_1.addCoupon)(newCoupon)).rejects.toBe(error);
    }));
});
// =====================================
// getCouponByCode
// =====================================
(0, vitest_1.describe)("getCouponByCode", () => {
    (0, vitest_1.it)("should return coupon by code", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindUnique.mockResolvedValue(couponData);
        const result = yield (0, Coupon_repo_1.getCouponByCode)("SUMMER20");
        (0, vitest_1.expect)(mockFindUnique).toHaveBeenCalledWith({
            where: { code: "SUMMER20" },
        });
        (0, vitest_1.expect)(result).toEqual(couponData);
    }));
    (0, vitest_1.it)("should return null if coupon does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindUnique.mockResolvedValue(null);
        const result = yield (0, Coupon_repo_1.getCouponByCode)("INVALID");
        (0, vitest_1.expect)(result).toBeNull();
    }));
    (0, vitest_1.it)("should pass repository error", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockFindUnique.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_repo_1.getCouponByCode)("SUMMER20")).rejects.toBe(error);
    }));
});
// =====================================
// getCouponById
// =====================================
(0, vitest_1.describe)("getCouponById", () => {
    (0, vitest_1.it)("should return coupon by ID", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindUnique.mockResolvedValue(couponData);
        const result = yield (0, Coupon_repo_1.getCouponById)(couponId);
        (0, vitest_1.expect)(mockFindUnique).toHaveBeenCalledWith({
            where: { id: couponId },
        });
        (0, vitest_1.expect)(result).toEqual(couponData);
    }));
    (0, vitest_1.it)("should return null if coupon does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindUnique.mockResolvedValue(null);
        const result = yield (0, Coupon_repo_1.getCouponById)(couponId);
        (0, vitest_1.expect)(result).toBeNull();
    }));
    (0, vitest_1.it)("should pass repository error", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockFindUnique.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_repo_1.getCouponById)(couponId)).rejects.toBe(error);
    }));
});
// =====================================
// getCoupons
// =====================================
(0, vitest_1.describe)("getCoupons", () => {
    (0, vitest_1.beforeEach)(() => {
        mockPrisma.$transaction.mockImplementation((queris) => __awaiter(void 0, void 0, void 0, function* () { return Promise.all(queris); }));
    });
    (0, vitest_1.it)("should return all coupons with Pag", () => __awaiter(void 0, void 0, void 0, function* () {
        const expectedData = [couponData];
        mockFindMany.mockResolvedValue([couponData]);
        mockCount.mockResolvedValue(10);
        const result = yield (0, Coupon_repo_1.getCoupons)(0, 5, "all");
        (0, vitest_1.expect)(mockFindMany).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(mockCount).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(mockFindMany).toHaveBeenCalledWith({
            where: {},
            skip: 0,
            take: 5,
        });
        (0, vitest_1.expect)(result).toEqual({
            coupons: expectedData,
            totalCount: 10,
            totalPages: 2
        });
    }));
    (0, vitest_1.it)("should return empty coupons if no coupons exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindMany.mockResolvedValue([]);
        mockCount.mockResolvedValue(0);
        const result = yield (0, Coupon_repo_1.getCoupons)(0, 10, "all");
        (0, vitest_1.expect)(result).toEqual({
            coupons: [],
            totalCount: 0,
            totalPages: 0,
        });
    }));
    (0, vitest_1.it)("should return only active coupons when isActive is true", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindMany.mockResolvedValue([couponData]);
        mockCount.mockResolvedValue(1);
        const result = yield (0, Coupon_repo_1.getCoupons)(0, 10, "true");
        (0, vitest_1.expect)(mockFindMany).toHaveBeenCalledWith({
            where: { isActive: true },
            skip: 0,
            take: 10,
        });
        (0, vitest_1.expect)(mockCount).toHaveBeenCalledWith({
            where: { isActive: true },
        });
        (0, vitest_1.expect)(result.coupons).toEqual([couponData]);
    }));
    (0, vitest_1.it)("should return only inactive coupons when isActive is false", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindMany.mockResolvedValue([]);
        mockCount.mockResolvedValue(0);
        const result = yield (0, Coupon_repo_1.getCoupons)(0, 10, "false");
        (0, vitest_1.expect)(mockFindMany).toHaveBeenCalledWith({
            where: { isActive: false },
            skip: 0,
            take: 10,
        });
        (0, vitest_1.expect)(mockCount).toHaveBeenCalledWith({
            where: { isActive: false },
        });
        (0, vitest_1.expect)(result.coupons).toEqual([]);
    }));
    (0, vitest_1.it)("should limit pageSize to MAX_PAGE_SIZE", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindMany.mockResolvedValue([]);
        mockCount.mockResolvedValue(100);
        yield (0, Coupon_repo_1.getCoupons)(0, 1000, "all");
        (0, vitest_1.expect)(mockFindMany).toHaveBeenCalledWith({
            where: {},
            skip: 0,
            take: MAX_PAGE_SIZE,
        });
    }));
    (0, vitest_1.it)("should use minimum pageSize of 1", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindMany.mockResolvedValue([]);
        mockCount.mockResolvedValue(5);
        yield (0, Coupon_repo_1.getCoupons)(0, 0, "all");
        (0, vitest_1.expect)(mockFindMany).toHaveBeenCalledWith({
            where: {},
            skip: 0,
            take: 1,
        });
    }));
    (0, vitest_1.it)("should pass repository error", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockPrisma.$transaction.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_repo_1.getCoupons)(0, 10, "all")).rejects.toBe(error);
    }));
});
// =====================================
// editCoupon
// =====================================
(0, vitest_1.describe)("editCoupon", () => {
    (0, vitest_1.it)("should update coupon successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const updates = { discount: 30 };
        const updatedCoupon = Object.assign(Object.assign({}, couponData), { discount: 30 });
        mockUpdate.mockResolvedValue(updatedCoupon);
        const result = yield (0, Coupon_repo_1.editCoupon)(couponId, updates);
        (0, vitest_1.expect)(mockUpdate).toHaveBeenCalledWith({
            where: { id: couponId },
            data: updates,
        });
        (0, vitest_1.expect)(result).toEqual(updatedCoupon);
    }));
    (0, vitest_1.it)("should pass repository error if updating coupon fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Update Failed");
        mockUpdate.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_repo_1.editCoupon)(couponId, { discount: 30 })).rejects.toBe(error);
    }));
});
// =====================================
// deleteCoupon
// =====================================
(0, vitest_1.describe)("deleteCoupon", () => {
    (0, vitest_1.it)("should delete coupon successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        mockDelete.mockResolvedValue(couponData);
        const result = yield (0, Coupon_repo_1.deleteCoupon)(couponId);
        (0, vitest_1.expect)(mockDelete).toHaveBeenCalledWith({
            where: { id: couponId },
        });
        (0, vitest_1.expect)(result).toEqual(couponData);
    }));
    (0, vitest_1.it)("should pass repository error if deleting coupon fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Delete Failed");
        mockDelete.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_repo_1.deleteCoupon)(couponId)).rejects.toBe(error);
    }));
});
// =====================================
// deactivateCoupon
// =====================================
(0, vitest_1.describe)("deactivateCoupon", () => {
    (0, vitest_1.it)("should deactivate coupon successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const deactivatedCoupon = Object.assign(Object.assign({}, couponData), { isActive: false });
        mockUpdate.mockResolvedValue(deactivatedCoupon);
        const result = yield (0, Coupon_repo_1.deactivateCoupon)(couponId);
        (0, vitest_1.expect)(mockUpdate).toHaveBeenCalledWith({
            where: { id: couponId },
            data: { isActive: false },
        });
        (0, vitest_1.expect)(result).toEqual(deactivatedCoupon);
    }));
    (0, vitest_1.it)("should pass repository error", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Deactivate Failed");
        mockUpdate.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_repo_1.deactivateCoupon)(couponId)).rejects.toBe(error);
    }));
});
// =====================================
// activateCoupon
// =====================================
(0, vitest_1.describe)("activateCoupon", () => {
    (0, vitest_1.it)("should activate coupon successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const activatedCoupon = Object.assign(Object.assign({}, couponData), { isActive: true });
        mockUpdate.mockResolvedValue(activatedCoupon);
        const result = yield (0, Coupon_repo_1.activateCoupon)(couponId);
        (0, vitest_1.expect)(mockUpdate).toHaveBeenCalledWith({
            where: { id: couponId },
            data: { isActive: true },
        });
        (0, vitest_1.expect)(result).toEqual(activatedCoupon);
    }));
    (0, vitest_1.it)("should pass repository error", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Activate Failed");
        mockUpdate.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_repo_1.activateCoupon)(couponId)).rejects.toBe(error);
    }));
});
//# sourceMappingURL=Coupon.repo.test.js.map