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
const { mockGetCouponByCode, mockGetCouponUsage, mockGetCartByUserId, mockAddCouponToCart, } = vitest_1.vi.hoisted(() => ({
    mockGetCouponByCode: vitest_1.vi.fn(),
    mockGetCouponUsage: vitest_1.vi.fn(),
    mockGetCartByUserId: vitest_1.vi.fn(),
    mockAddCouponToCart: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../modules/Coupon/Coupon.repo", () => ({
    getCouponByCode: mockGetCouponByCode,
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
const couponCode = "coupon";
const couponData = {
    id: couponId,
    code: couponCode,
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
    mockGetCouponByCode.mockResolvedValue(couponData);
    mockGetCartByUserId.mockResolvedValue(cartData);
    mockGetCouponUsage.mockResolvedValue({ usageCount: 0 });
    mockAddCouponToCart.mockResolvedValue(newCart);
};
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
});
// =====================================
// addCouponToCartS
// =================== ==================
(0, vitest_1.describe)("addCouponToCartS", () => {
    (0, vitest_1.it)("should apply coupon successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        const result = yield (0, Cart_service_1.addCouponToCartS)({
            userId,
            couponCode,
        });
        (0, vitest_1.expect)(mockGetCouponByCode).toHaveBeenCalledWith(couponCode);
        (0, vitest_1.expect)(mockGetCartByUserId).toHaveBeenCalledWith(userId);
        (0, vitest_1.expect)(mockGetCouponUsage).toHaveBeenCalledWith(userId, couponId);
        (0, vitest_1.expect)(mockAddCouponToCart).toHaveBeenCalledWith(userId, couponId, vitest_1.expect.anything(), vitest_1.expect.anything());
        (0, vitest_1.expect)(result).toEqual({
            cart: newCart,
        });
    }));
    (0, vitest_1.it)("should throw 404 if coupon does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCouponByCode.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponCode })).rejects.toMatchObject({
            message: "Coupon Not Found",
            statusCode: 404,
        });
        (0, vitest_1.expect)(mockGetCartByUserId).toHaveBeenCalledWith(userId);
        (0, vitest_1.expect)(mockGetCouponUsage).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockAddCouponToCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw 404 if cart does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCouponByCode.mockResolvedValue(couponData);
        mockGetCartByUserId.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponCode })).rejects.toMatchObject({
            message: "Cart Not Found",
            statusCode: 404,
        });
        (0, vitest_1.expect)(mockGetCouponUsage).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockAddCouponToCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw 400 if coupon is already applied", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, cartData), { couponId: "another-coupon" }));
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponCode })).rejects.toMatchObject({
            message: "Coupon Already Applied",
            statusCode: 400,
        });
        (0, vitest_1.expect)(mockGetCouponUsage).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockAddCouponToCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw 400 if coupon is not valid for cart", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        mockGetCouponByCode.mockResolvedValue(Object.assign(Object.assign({}, couponData), { minAmount: new client_1.Prisma.Decimal(200) }));
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponCode })).rejects.toBeInstanceOf(Error);
        (0, vitest_1.expect)(mockGetCouponUsage).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockAddCouponToCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw 400 if user reached coupon usage limit", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        mockGetCouponUsage.mockResolvedValue({
            usageCount: 2,
        });
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponCode })).rejects.toMatchObject({
            message: "Coupon usage limit reached",
            statusCode: 400,
        });
        (0, vitest_1.expect)(mockAddCouponToCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should allow applying coupon if usage count is below limit", () => __awaiter(void 0, void 0, void 0, function* () {
        setupValidScenario();
        mockGetCouponUsage.mockResolvedValue({
            usageCount: 1,
        });
        const result = yield (0, Cart_service_1.addCouponToCartS)({
            userId,
            couponCode,
        });
        (0, vitest_1.expect)(mockAddCouponToCart).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(result).toEqual({
            cart: newCart,
        });
    }));
    (0, vitest_1.it)("should pass repository error", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockGetCouponByCode.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponCode })).rejects.toBe(error);
    }));
});
//# sourceMappingURL=CouponCart.service.test.js.map