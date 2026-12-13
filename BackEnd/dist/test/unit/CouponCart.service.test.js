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
// 1. Mock repository functions
const { mockGetCouponById, mockGetCouponUsage, mockGetCartByUserId, mockAddCouponToCart, } = vitest_1.vi.hoisted(() => ({
    mockGetCouponById: vitest_1.vi.fn(),
    mockGetCouponUsage: vitest_1.vi.fn(),
    mockGetCartByUserId: vitest_1.vi.fn(),
    mockAddCouponToCart: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../modules/Coupon/Coupon.repo", () => ({
    getCouponById: mockGetCouponById,
}));
vitest_1.vi.mock("../../modules/CouponUsage/CouponUsage.repo", () => ({
    getCouponUsageByUserIdAndCouponId: mockGetCouponUsage,
}));
vitest_1.vi.mock("../../modules/Cart/Cart.repo", () => ({
    getCartByUserId: mockGetCartByUserId,
    addCouponToCart: mockAddCouponToCart,
}));
const Cart_service_1 = require("../../modules/Cart/Cart.service");
// Test data
const userId = "user-123";
const couponId = "coupon-123";
const couponData = {
    id: couponId,
    isActive: true,
    type: "FIXED",
    discount: 20,
    minAmount: new client_1.Prisma.Decimal(50),
    maxAmount: new client_1.Prisma.Decimal(500),
    maxUses: 100,
    useCount: 5,
    maxUsesPerUser: 2,
    startDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
};
const cartData = {
    userId,
    couponId: null,
    subtotal: new client_1.Prisma.Decimal(100),
};
const newCart = Object.assign(Object.assign({}, cartData), { couponId, discountAmount: new client_1.Prisma.Decimal(20) });
const setupValidScenario = () => {
    mockGetCouponById.mockResolvedValue(couponData);
    mockGetCartByUserId.mockResolvedValue(cartData);
    mockGetCouponUsage.mockResolvedValue(0);
    mockAddCouponToCart.mockResolvedValue(newCart);
};
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
});
// =====================================
// addCouponToCartS
// =====================================
(0, vitest_1.describe)("addCouponToCartS", () => {
    // Success cases
    (0, vitest_1.it)("should apply a FIXED coupon successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        const result = yield (0, Cart_service_1.addCouponToCartS)({ userId, couponId });
        (0, vitest_1.expect)(mockGetCouponById).toHaveBeenCalledWith(couponId);
        (0, vitest_1.expect)(mockGetCartByUserId).toHaveBeenCalledWith(userId);
        (0, vitest_1.expect)(mockGetCouponUsage).toHaveBeenCalledWith(userId, couponId);
        (0, vitest_1.expect)(mockAddCouponToCart).toHaveBeenCalledWith(userId, couponId, new client_1.Prisma.Decimal(20));
        (0, vitest_1.expect)(result).toEqual({
            cart: newCart,
            finalTotal: new client_1.Prisma.Decimal(80),
        });
    }));
    (0, vitest_1.it)("should calculate PERCENTAGE discount correctly", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        mockGetCouponById.mockResolvedValue(Object.assign(Object.assign({}, couponData), { type: "PERCENTAGE", discount: 20 }));
        const result = yield (0, Cart_service_1.addCouponToCartS)({ userId, couponId });
        (0, vitest_1.expect)(mockAddCouponToCart).toHaveBeenCalledWith(userId, couponId, new client_1.Prisma.Decimal(20));
        (0, vitest_1.expect)(result.finalTotal).toEqual(new client_1.Prisma.Decimal(80));
    }));
    (0, vitest_1.it)("should not allow discount to exceed cart subtotal", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        mockGetCouponById.mockResolvedValue(Object.assign(Object.assign({}, couponData), { type: "FIXED", discount: 150 }));
        const result = yield (0, Cart_service_1.addCouponToCartS)({ userId, couponId });
        (0, vitest_1.expect)(mockAddCouponToCart).toHaveBeenCalledWith(userId, couponId, new client_1.Prisma.Decimal(100));
        (0, vitest_1.expect)(result.finalTotal).toEqual(new client_1.Prisma.Decimal(0));
    }));
    // Coupon validation
    (0, vitest_1.it)("should throw an error if coupon does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCouponById.mockResolvedValue(null);
        mockGetCartByUserId.mockResolvedValue(cartData);
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponId })).rejects.toThrow("Coupon Not Found");
        (0, vitest_1.expect)(mockAddCouponToCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if coupon is already applied", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, cartData), { couponId: "another-coupon" }));
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponId })).rejects.toThrow("Coupon Already Applied");
        (0, vitest_1.expect)(mockAddCouponToCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if cart does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCouponById.mockResolvedValue(couponData);
        mockGetCartByUserId.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponId })).rejects.toThrow("Cart Not Found");
        (0, vitest_1.expect)(mockAddCouponToCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if coupon is inactive", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        mockGetCouponById.mockResolvedValue(Object.assign(Object.assign({}, couponData), { isActive: false }));
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponId })).rejects.toThrow("Coupon is not active");
        (0, vitest_1.expect)(mockAddCouponToCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if cart subtotal is less than minAmount", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, cartData), { subtotal: new client_1.Prisma.Decimal(30) }));
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponId })).rejects.toThrow("Invalid Cart Amount");
        (0, vitest_1.expect)(mockAddCouponToCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if cart subtotal is greater than maxAmount", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, cartData), { subtotal: new client_1.Prisma.Decimal(600) }));
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponId })).rejects.toThrow("Invalid Cart Amount");
        (0, vitest_1.expect)(mockAddCouponToCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should ignore maxAmount if it is zero", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        mockGetCouponById.mockResolvedValue(Object.assign(Object.assign({}, couponData), { maxAmount: new client_1.Prisma.Decimal(0) }));
        const result = yield (0, Cart_service_1.addCouponToCartS)({ userId, couponId });
        (0, vitest_1.expect)(result.finalTotal).toEqual(new client_1.Prisma.Decimal(80));
    }));
    (0, vitest_1.it)("should throw an error if coupon usage limit is reached", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        mockGetCouponById.mockResolvedValue(Object.assign(Object.assign({}, couponData), { useCount: 100, maxUses: 100 }));
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponId })).rejects.toThrow("Coupon usage limit reached");
        (0, vitest_1.expect)(mockGetCouponUsage).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockAddCouponToCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if coupon date is not valid", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        mockGetCouponById.mockResolvedValue(Object.assign(Object.assign({}, couponData), { startDate: new Date(Date.now() + 24 * 60 * 60 * 1000) }));
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponId })).rejects.toThrow("Invalid Coupon Date");
        (0, vitest_1.expect)(mockGetCouponUsage).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockAddCouponToCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if user usage limit is reached", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        mockGetCouponUsage.mockResolvedValue(2);
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponId })).rejects.toThrow("Coupon usage limit reached");
        (0, vitest_1.expect)(mockAddCouponToCart).not.toHaveBeenCalled();
    }));
    // Repository errors
    (0, vitest_1.it)("should pass repository error if getting coupon fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockGetCouponById.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponId })).rejects.toThrow("Database Error");
        (0, vitest_1.expect)(mockGetCartByUserId).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass repository error if adding coupon to cart fails", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        const error = new Error("Update Failed");
        mockAddCouponToCart.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponId })).rejects.toThrow("Update Failed");
    }));
});
//# sourceMappingURL=CouponCart.service.test.js.map