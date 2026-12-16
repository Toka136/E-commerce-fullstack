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
const client_1 = require("../../generated/prisma/client");
// Mock repository functions
const { mockGetCouponByCode, mockGetCouponById, mockGetCoupons, mockAddCoupon, mockEditCoupon, mockDeleteCoupon, mockDeactivateCoupon, mockActivateCoupon, } = vitest_1.vi.hoisted(() => ({
    mockGetCouponByCode: vitest_1.vi.fn(),
    mockGetCouponById: vitest_1.vi.fn(),
    mockGetCoupons: vitest_1.vi.fn(),
    mockAddCoupon: vitest_1.vi.fn(),
    mockEditCoupon: vitest_1.vi.fn(),
    mockDeleteCoupon: vitest_1.vi.fn(),
    mockDeactivateCoupon: vitest_1.vi.fn(),
    mockActivateCoupon: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../modules/Coupon/Coupon.repo", () => ({
    getCouponByCode: mockGetCouponByCode,
    getCouponById: mockGetCouponById,
    getCoupons: mockGetCoupons,
    addCoupon: mockAddCoupon,
    editCoupon: mockEditCoupon,
    deleteCoupon: mockDeleteCoupon,
    deactivateCoupon: mockDeactivateCoupon,
    activateCoupon: mockActivateCoupon,
}));
const Coupon_service_1 = require("../../modules/Coupon/Coupon.service");
// Test data
const couponId = "coupon-123";
const couponData = {
    id: couponId,
    code: "SUMMER20",
    type: "FIXED",
    discount: 20,
    minAmount: new client_1.Prisma.Decimal(50),
    maxAmount: new client_1.Prisma.Decimal(500),
    maxUses: 100,
    useCount: 0,
    maxUsesPerUser: 2,
    isActive: true,
    startDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
};
const setupValidCoupon = () => {
    mockGetCouponByCode.mockResolvedValue(null);
    mockGetCouponById.mockResolvedValue(couponData);
    mockGetCoupons.mockResolvedValue([couponData]);
    mockAddCoupon.mockResolvedValue(couponData);
    mockEditCoupon.mockResolvedValue(couponData);
    mockDeleteCoupon.mockResolvedValue(couponData);
    mockDeactivateCoupon.mockResolvedValue(Object.assign(Object.assign({}, couponData), { isActive: false }));
    mockActivateCoupon.mockResolvedValue(Object.assign(Object.assign({}, couponData), { isActive: true }));
};
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
});
// =====================================
// addCouponS
// =====================================
(0, vitest_1.describe)("addCouponS", () => {
    (0, vitest_1.it)("should add coupon successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        const newCoupon = {
            code: "SUMMER20",
            type: "FIXED",
            discount: 20,
        };
        const result = yield (0, Coupon_service_1.addCouponS)(newCoupon);
        (0, vitest_1.expect)(mockGetCouponByCode).toHaveBeenCalledWith("SUMMER20");
        (0, vitest_1.expect)(mockAddCoupon).toHaveBeenCalledWith(newCoupon);
        (0, vitest_1.expect)(result).toEqual(couponData);
    }));
    (0, vitest_1.it)("should throw an error if coupon already exists", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        mockGetCouponByCode.mockResolvedValue(couponData);
        yield (0, vitest_1.expect)((0, Coupon_service_1.addCouponS)({ code: "SUMMER20" })).rejects.toThrow("Coupon Already Exists");
        (0, vitest_1.expect)(mockAddCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass repository error if checking coupon fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockGetCouponByCode.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_service_1.addCouponS)({ code: "SUMMER20" })).rejects.toBe(error);
        (0, vitest_1.expect)(mockAddCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass repository error if adding coupon fails", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        const error = new Error("Insert Failed");
        mockAddCoupon.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_service_1.addCouponS)({ code: "SUMMER20" })).rejects.toBe(error);
    }));
});
// =====================================
// getCouponS
// =====================================
(0, vitest_1.describe)("getCouponS", () => {
    (0, vitest_1.it)("should return coupon if it exists", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        mockGetCouponByCode.mockResolvedValue(couponData);
        const result = yield (0, Coupon_service_1.getCouponS)("SUMMER20");
        (0, vitest_1.expect)(mockGetCouponByCode).toHaveBeenCalledWith("SUMMER20");
        (0, vitest_1.expect)(result).toEqual(couponData);
    }));
    (0, vitest_1.it)("should throw an error if coupon does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCouponByCode.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Coupon_service_1.getCouponS)("INVALID")).rejects.toThrow("Coupon Not Found");
    }));
    (0, vitest_1.it)("should pass repository error", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockGetCouponByCode.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_service_1.getCouponS)("SUMMER20")).rejects.toBe(error);
    }));
});
// =====================================
// getCouponsS
// =====================================
(0, vitest_1.describe)("getCouponsS", () => {
    (0, vitest_1.it)("should use default pagination values", () => __awaiter(void 0, void 0, void 0, function* () {
        const response = {
            coupons: [couponData],
            totalCount: 1,
            totalPages: 1,
        };
        mockGetCoupons.mockResolvedValue(response);
        const result = yield (0, Coupon_service_1.getCouponsS)({});
        (0, vitest_1.expect)(mockGetCoupons).toHaveBeenCalledWith(0, 4, "all");
        (0, vitest_1.expect)(result).toEqual(Object.assign(Object.assign({}, response), { currentPage: 1 }));
    }));
    (0, vitest_1.it)("should pass pagination values correctly", () => __awaiter(void 0, void 0, void 0, function* () {
        const response = {
            coupons: [couponData],
            totalCount: 10,
            totalPages: 2,
        };
        mockGetCoupons.mockResolvedValue(response);
        const result = yield (0, Coupon_service_1.getCouponsS)({
            pageSize: "5",
            currentPage: "2",
        });
        (0, vitest_1.expect)(mockGetCoupons).toHaveBeenCalledWith(5, 5, "all");
        (0, vitest_1.expect)(result).toEqual(Object.assign(Object.assign({}, response), { currentPage: 2 }));
    }));
    (0, vitest_1.it)("should pass isActive filter correctly", () => __awaiter(void 0, void 0, void 0, function* () {
        const response = {
            coupons: [couponData],
            totalCount: 1,
            totalPages: 1,
        };
        mockGetCoupons.mockResolvedValue(response);
        const result = yield (0, Coupon_service_1.getCouponsS)({
            isActive: "true",
        });
        (0, vitest_1.expect)(mockGetCoupons).toHaveBeenCalledWith(0, 4, "true");
        (0, vitest_1.expect)(result.currentPage).toBe(1);
    }));
    (0, vitest_1.it)("should handle empty coupons array", () => __awaiter(void 0, void 0, void 0, function* () {
        const response = {
            coupons: [],
            totalCount: 0,
            totalPages: 0,
        };
        mockGetCoupons.mockResolvedValue(response);
        const result = yield (0, Coupon_service_1.getCouponsS)({});
        (0, vitest_1.expect)(result).toEqual(Object.assign(Object.assign({}, response), { currentPage: 1 }));
    }));
    (0, vitest_1.it)("should pass repository error", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockGetCoupons.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_service_1.getCouponsS)({})).rejects.toBe(error);
    }));
});
// =====================================
// editCouponS
// =====================================
(0, vitest_1.describe)("editCouponS", () => {
    (0, vitest_1.it)("should edit coupon successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        const updates = {
            discount: 30,
        };
        const result = yield (0, Coupon_service_1.editCouponS)(couponId, updates);
        (0, vitest_1.expect)(mockGetCouponById).toHaveBeenCalledWith(couponId);
        (0, vitest_1.expect)(mockEditCoupon).toHaveBeenCalledWith(couponId, updates);
        (0, vitest_1.expect)(result).toEqual(couponData);
    }));
    (0, vitest_1.it)("should throw an error if coupon does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCouponById.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Coupon_service_1.editCouponS)(couponId, { discount: 30 })).rejects.toThrow("Coupon Not Found");
        (0, vitest_1.expect)(mockEditCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if coupon was already used", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        mockGetCouponById.mockResolvedValue(Object.assign(Object.assign({}, couponData), { useCount: 1 }));
        yield (0, vitest_1.expect)((0, Coupon_service_1.editCouponS)(couponId, { discount: 30 })).rejects.toThrow("Coupon Already Used please create a new one");
        (0, vitest_1.expect)(mockEditCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if percentage discount exceeds 90", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        const updates = {
            type: "PERCENTAGE",
            discount: 95,
        };
        yield (0, vitest_1.expect)((0, Coupon_service_1.editCouponS)(couponId, updates)).rejects.toThrow("Percentage discount cannot exceed 90%");
        (0, vitest_1.expect)(mockEditCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should allow percentage discount equal to 90", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        const updates = {
            type: "PERCENTAGE",
            discount: 90,
        };
        yield (0, Coupon_service_1.editCouponS)(couponId, updates);
        (0, vitest_1.expect)(mockEditCoupon).toHaveBeenCalledWith(couponId, updates);
    }));
    (0, vitest_1.it)("should throw an error if endDate is before startDate", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        const updates = {
            startDate: new Date("2027-01-10"),
            endDate: new Date("2027-01-05"),
        };
        yield (0, vitest_1.expect)((0, Coupon_service_1.editCouponS)(couponId, updates)).rejects.toThrow("End date must be after start date");
        (0, vitest_1.expect)(mockEditCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if endDate equals startDate", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        const sameDate = new Date("2027-01-10");
        yield (0, vitest_1.expect)((0, Coupon_service_1.editCouponS)(couponId, {
            startDate: sameDate,
            endDate: sameDate,
        })).rejects.toThrow("End date must be after start date");
    }));
    (0, vitest_1.it)("should throw an error if maxAmount is less than minAmount", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        const updates = {
            minAmount: new client_1.Prisma.Decimal(200),
            maxAmount: new client_1.Prisma.Decimal(100),
        };
        yield (0, vitest_1.expect)((0, Coupon_service_1.editCouponS)(couponId, updates)).rejects.toThrow("Max amount cannot be less than min amount");
        (0, vitest_1.expect)(mockEditCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should allow maxAmount equal to minAmount", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        const updates = {
            minAmount: new client_1.Prisma.Decimal(100),
            maxAmount: new client_1.Prisma.Decimal(100),
        };
        yield (0, Coupon_service_1.editCouponS)(couponId, updates);
        (0, vitest_1.expect)(mockEditCoupon).toHaveBeenCalledWith(couponId, updates);
    }));
    (0, vitest_1.it)("should pass repository error if getting coupon fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockGetCouponById.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_service_1.editCouponS)(couponId, { discount: 30 })).rejects.toBe(error);
        (0, vitest_1.expect)(mockEditCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass repository error if updating coupon fails", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        const error = new Error("Update Failed");
        mockEditCoupon.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_service_1.editCouponS)(couponId, { discount: 30 })).rejects.toBe(error);
    }));
});
// =====================================
// deleteCouponS
// =====================================
(0, vitest_1.describe)("deleteCouponS", () => {
    (0, vitest_1.it)("should delete coupon successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        const result = yield (0, Coupon_service_1.deleteCouponS)(couponId);
        (0, vitest_1.expect)(mockGetCouponById).toHaveBeenCalledWith(couponId);
        (0, vitest_1.expect)(mockDeleteCoupon).toHaveBeenCalledWith(couponId);
        (0, vitest_1.expect)(result).toEqual(couponData);
    }));
    (0, vitest_1.it)("should throw an error if coupon does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCouponById.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Coupon_service_1.deleteCouponS)(couponId)).rejects.toThrow("Coupon Not Found");
        (0, vitest_1.expect)(mockDeleteCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if coupon was already used", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        mockGetCouponById.mockResolvedValue(Object.assign(Object.assign({}, couponData), { useCount: 1 }));
        yield (0, vitest_1.expect)((0, Coupon_service_1.deleteCouponS)(couponId)).rejects.toThrow("Coupon Already Used please deactivate it");
        (0, vitest_1.expect)(mockDeleteCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass repository error if getting coupon fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockGetCouponById.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_service_1.deleteCouponS)(couponId)).rejects.toBe(error);
        (0, vitest_1.expect)(mockDeleteCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass repository error if deleting coupon fails", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        const error = new Error("Delete Failed");
        mockDeleteCoupon.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_service_1.deleteCouponS)(couponId)).rejects.toBe(error);
    }));
});
// =====================================
// deactivateCouponS
// =====================================
(0, vitest_1.describe)("deactivateCouponS", () => {
    (0, vitest_1.it)("should deactivate coupon successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        const result = yield (0, Coupon_service_1.deactivateCouponS)(couponId);
        (0, vitest_1.expect)(mockGetCouponById).toHaveBeenCalledWith(couponId);
        (0, vitest_1.expect)(mockDeactivateCoupon).toHaveBeenCalledWith(couponId);
        (0, vitest_1.expect)(result.isActive).toBe(false);
    }));
    (0, vitest_1.it)("should throw an error if coupon does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCouponById.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Coupon_service_1.deactivateCouponS)(couponId)).rejects.toThrow("Coupon Not Found");
        (0, vitest_1.expect)(mockDeactivateCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if coupon is already deactivated", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        mockGetCouponById.mockResolvedValue(Object.assign(Object.assign({}, couponData), { isActive: false }));
        yield (0, vitest_1.expect)((0, Coupon_service_1.deactivateCouponS)(couponId)).rejects.toThrow("Coupon Already Deactivated");
        (0, vitest_1.expect)(mockDeactivateCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass repository error if getting coupon fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockGetCouponById.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_service_1.deactivateCouponS)(couponId)).rejects.toBe(error);
        (0, vitest_1.expect)(mockDeactivateCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass repository error if deactivating coupon fails", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        const error = new Error("Update Failed");
        mockDeactivateCoupon.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_service_1.deactivateCouponS)(couponId)).rejects.toBe(error);
    }));
});
// =====================================
// activateCouponS
// =====================================
(0, vitest_1.describe)("activateCouponS", () => {
    (0, vitest_1.it)("should activate coupon successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        mockGetCouponById.mockResolvedValue(Object.assign(Object.assign({}, couponData), { isActive: false }));
        const result = yield (0, Coupon_service_1.activateCouponS)(couponId);
        (0, vitest_1.expect)(mockGetCouponById).toHaveBeenCalledWith(couponId);
        (0, vitest_1.expect)(mockActivateCoupon).toHaveBeenCalledWith(couponId);
        (0, vitest_1.expect)(result.isActive).toBe(true);
    }));
    (0, vitest_1.it)("should throw an error if coupon does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCouponById.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Coupon_service_1.activateCouponS)(couponId)).rejects.toThrow("Coupon Not Found");
        (0, vitest_1.expect)(mockActivateCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if coupon is already activated", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        yield (0, vitest_1.expect)((0, Coupon_service_1.activateCouponS)(couponId)).rejects.toThrow("Coupon Already Activated");
        (0, vitest_1.expect)(mockActivateCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if coupon is expired", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        mockGetCouponById.mockResolvedValue(Object.assign(Object.assign({}, couponData), { isActive: false, endDate: new Date(Date.now() - 24 * 60 * 60 * 1000) }));
        yield (0, vitest_1.expect)((0, Coupon_service_1.activateCouponS)(couponId)).rejects.toThrow("Coupon is expired");
        (0, vitest_1.expect)(mockActivateCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if coupon is not available yet", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        mockGetCouponById.mockResolvedValue(Object.assign(Object.assign({}, couponData), { isActive: false, startDate: new Date(Date.now() + 24 * 60 * 60 * 1000) }));
        yield (0, vitest_1.expect)((0, Coupon_service_1.activateCouponS)(couponId)).rejects.toThrow("Coupon is not available yet");
        (0, vitest_1.expect)(mockActivateCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if coupon usage limit is reached", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        mockGetCouponById.mockResolvedValue(Object.assign(Object.assign({}, couponData), { isActive: false, useCount: 100, maxUses: 100 }));
        yield (0, vitest_1.expect)((0, Coupon_service_1.activateCouponS)(couponId)).rejects.toThrow("Coupon usage limit reached");
        (0, vitest_1.expect)(mockActivateCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should allow activation if maxUses is null", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        mockGetCouponById.mockResolvedValue(Object.assign(Object.assign({}, couponData), { isActive: false, maxUses: null }));
        yield (0, Coupon_service_1.activateCouponS)(couponId);
        (0, vitest_1.expect)(mockActivateCoupon).toHaveBeenCalledWith(couponId);
    }));
    (0, vitest_1.it)("should pass repository error if getting coupon fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockGetCouponById.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_service_1.activateCouponS)(couponId)).rejects.toBe(error);
        (0, vitest_1.expect)(mockActivateCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass repository error if activating coupon fails", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidCoupon();
        mockGetCouponById.mockResolvedValue(Object.assign(Object.assign({}, couponData), { isActive: false }));
        const error = new Error("Update Failed");
        mockActivateCoupon.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Coupon_service_1.activateCouponS)(couponId)).rejects.toBe(error);
    }));
});
//# sourceMappingURL=Coupon.service.test.js.map