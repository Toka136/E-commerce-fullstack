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
// ==================== Mocks ====================
const { mockFindOnlyBookById, mockGetCartByUserId, mockInsertCart, mockInsertEmptyCart, mockAddProductToCart, mockUpdateQuantity, mockRemoveProductFromCart, mockRemoveCouponFromCart, mockAddCouponToCart, mockGetCouponByCode, mockGetCouponUsage, mockIsCouponValidForCart, mockCalculateCouponDiscount, mockRecalculateCartCoupon, } = vitest_1.vi.hoisted(() => ({
    mockFindOnlyBookById: vitest_1.vi.fn(),
    mockGetCartByUserId: vitest_1.vi.fn(),
    mockInsertCart: vitest_1.vi.fn(),
    mockInsertEmptyCart: vitest_1.vi.fn(),
    mockAddProductToCart: vitest_1.vi.fn(),
    mockUpdateQuantity: vitest_1.vi.fn(),
    mockRemoveProductFromCart: vitest_1.vi.fn(),
    mockRemoveCouponFromCart: vitest_1.vi.fn(),
    mockAddCouponToCart: vitest_1.vi.fn(),
    mockGetCouponByCode: vitest_1.vi.fn(),
    mockGetCouponUsage: vitest_1.vi.fn(),
    mockIsCouponValidForCart: vitest_1.vi.fn(),
    mockCalculateCouponDiscount: vitest_1.vi.fn(),
    mockRecalculateCartCoupon: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../modules/Books/book.repo", () => ({
    findOnlyBookById: mockFindOnlyBookById,
    findBookById: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../modules/Cart/Cart.repo", () => ({
    getCartByUserId: mockGetCartByUserId,
    insertCart: mockInsertCart,
    insertEmptyCart: mockInsertEmptyCart,
    addProductToCart: mockAddProductToCart,
    updateQuantity: mockUpdateQuantity,
    removeProductFromCart: mockRemoveProductFromCart,
    addCouponToCart: mockAddCouponToCart,
    removeCouponFromCart: mockRemoveCouponFromCart,
}));
vitest_1.vi.mock("../../modules/Coupon/Coupon.repo", () => ({
    getCouponByCode: mockGetCouponByCode,
    getCouponById: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../modules/CouponUsage/CouponUsage.repo", () => ({
    getCouponUsageByUserIdAndCouponId: mockGetCouponUsage,
}));
vitest_1.vi.mock("../../modules/Coupon/utils/couponvalidation&discount", () => ({
    isCouponValidForCart: mockIsCouponValidForCart,
    calculateCouponDiscount: mockCalculateCouponDiscount,
}));
vitest_1.vi.mock("../../modules/Cart/helper/recalculateCartCoupon", () => ({
    recalculateCartCoupon: mockRecalculateCartCoupon,
}));
const Cart_service_1 = require("../../modules/Cart/Cart.service");
// ==================== Test Data ====================
const tx = {};
const userId = "user-123";
const bookId = "book-123";
const product = {
    id: bookId,
    price: new client_1.Prisma.Decimal(100),
    stock: 10,
};
const cartItem = {
    book: { id: bookId },
    quantity: 2,
};
const existingCart = {
    id: "cart-123",
    userId,
    couponId: null,
    subtotal: new client_1.Prisma.Decimal(200),
    items: [cartItem],
};
const updatedCart = Object.assign(Object.assign({}, existingCart), { subtotal: new client_1.Prisma.Decimal(400) });
const input = {
    userId,
    bookId,
    quantity: 2,
};
const coupon = {
    id: "coupon-123",
    code: "SAVE10",
    discount: 10,
    type: "PERCENTAGE",
    maxUsesPerUser: 3,
};
const discountResult = {
    discountAmount: new client_1.Prisma.Decimal(40),
    totalAfterCoupon: new client_1.Prisma.Decimal(360),
};
// ==================== Reset Mocks ====================
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
    mockRecalculateCartCoupon.mockResolvedValue({
        couponRemoved: false,
    });
    mockIsCouponValidForCart.mockReturnValue("");
    mockGetCouponUsage.mockResolvedValue(0);
});
// ======================================================
// addProductInCart_S
// ======================================================
(0, vitest_1.describe)("addProductInCart_S", () => {
    (0, vitest_1.it)("should throw an error if the product does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOnlyBookById.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Cart_service_1.addProductInCart_S)(input, tx)).rejects.toThrow("Product Not Found");
        (0, vitest_1.expect)(mockFindOnlyBookById).toHaveBeenCalledWith(bookId, tx);
        (0, vitest_1.expect)(mockGetCartByUserId).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should create a new cart if the user does not have one", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOnlyBookById.mockResolvedValue(product);
        mockGetCartByUserId.mockResolvedValue(null);
        mockInsertCart.mockResolvedValue({ id: "new-cart" });
        yield (0, Cart_service_1.addProductInCart_S)(input, tx);
        (0, vitest_1.expect)(mockInsertCart).toHaveBeenCalledWith({
            userId,
            bookId,
            quantity: 2,
            price: product.price,
        }, tx);
        // No existing cart means no coupon recalculation.
        (0, vitest_1.expect)(mockRecalculateCartCoupon).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should use quantity 1 if quantity is not provided", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOnlyBookById.mockResolvedValue(product);
        mockGetCartByUserId.mockResolvedValue(null);
        yield (0, Cart_service_1.addProductInCart_S)({ userId, bookId }, tx);
        (0, vitest_1.expect)(mockInsertCart).toHaveBeenCalledWith({
            userId,
            bookId,
            quantity: 1,
            price: product.price,
        }, tx);
    }));
    (0, vitest_1.it)("should throw an error if requested quantity exceeds stock", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOnlyBookById.mockResolvedValue(product);
        mockGetCartByUserId.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Cart_service_1.addProductInCart_S)(Object.assign(Object.assign({}, input), { quantity: 11 }), tx)).rejects.toThrow("Out of Stock");
        (0, vitest_1.expect)(mockInsertCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should update quantity if the product already exists in the cart", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOnlyBookById.mockResolvedValue(product);
        mockGetCartByUserId.mockResolvedValue(existingCart);
        mockUpdateQuantity.mockResolvedValue(updatedCart);
        yield (0, Cart_service_1.addProductInCart_S)(input, tx);
        (0, vitest_1.expect)(mockUpdateQuantity).toHaveBeenCalledWith({
            userId,
            bookId,
            quantity: 4,
            price: product.price,
        }, tx);
        (0, vitest_1.expect)(mockRecalculateCartCoupon).toHaveBeenCalledWith(userId, existingCart.couponId, updatedCart.subtotal, tx);
    }));
    (0, vitest_1.it)("should throw an error if updated quantity exceeds stock", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOnlyBookById.mockResolvedValue(product);
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, existingCart), { items: [Object.assign(Object.assign({}, cartItem), { quantity: 9 })] }));
        yield (0, vitest_1.expect)((0, Cart_service_1.addProductInCart_S)(input, tx)).rejects.toThrow("Out of Stock");
        (0, vitest_1.expect)(mockUpdateQuantity).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should add a new product if it does not exist in the cart", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOnlyBookById.mockResolvedValue(product);
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, existingCart), { items: [] }));
        mockAddProductToCart.mockResolvedValue(updatedCart);
        yield (0, Cart_service_1.addProductInCart_S)(input, tx);
        (0, vitest_1.expect)(mockAddProductToCart).toHaveBeenCalledWith({
            userId,
            bookId,
            quantity: 2,
            price: product.price,
        }, tx);
        (0, vitest_1.expect)(mockRecalculateCartCoupon).toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if quantity exceeds stock when adding a new product", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOnlyBookById.mockResolvedValue(product);
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, existingCart), { items: [] }));
        yield (0, vitest_1.expect)((0, Cart_service_1.addProductInCart_S)(Object.assign(Object.assign({}, input), { quantity: 11 }), tx)).rejects.toThrow("Out of Stock");
        (0, vitest_1.expect)(mockAddProductToCart).not.toHaveBeenCalled();
    }));
});
// ======================================================
// getCartS
// ======================================================
(0, vitest_1.describe)("getCartS", () => {
    (0, vitest_1.it)("should return the existing cart", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(existingCart);
        const result = yield (0, Cart_service_1.getCartS)(userId);
        (0, vitest_1.expect)(result).toEqual(existingCart);
        (0, vitest_1.expect)(mockGetCartByUserId).toHaveBeenCalledWith(userId);
        (0, vitest_1.expect)(mockInsertEmptyCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should create an empty cart if the user does not have one", () => __awaiter(void 0, void 0, void 0, function* () {
        const emptyCart = {
            id: "empty-cart",
            userId,
            items: [],
        };
        mockGetCartByUserId.mockResolvedValue(null);
        mockInsertEmptyCart.mockResolvedValue(emptyCart);
        const result = yield (0, Cart_service_1.getCartS)(userId);
        (0, vitest_1.expect)(result).toEqual(emptyCart);
        (0, vitest_1.expect)(mockInsertEmptyCart).toHaveBeenCalledWith(userId);
    }));
});
// ======================================================
// removeProductFromCartS
// ======================================================
(0, vitest_1.describe)("removeProductFromCartS", () => {
    (0, vitest_1.it)("should throw an error if the cart does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Cart_service_1.removeProductFromCartS)({ userId, bookId }, tx)).rejects.toThrow("Cart Not Found");
        (0, vitest_1.expect)(mockRemoveProductFromCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should remove the product and recalculate the coupon", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(existingCart);
        mockRemoveProductFromCart.mockResolvedValue(updatedCart);
        const result = yield (0, Cart_service_1.removeProductFromCartS)({ userId, bookId }, tx);
        (0, vitest_1.expect)(mockRemoveProductFromCart).toHaveBeenCalledWith(userId, bookId, tx);
        (0, vitest_1.expect)(mockRecalculateCartCoupon).toHaveBeenCalledWith(userId, existingCart.couponId, updatedCart.subtotal, tx);
        (0, vitest_1.expect)(result).toEqual({ couponRemoved: false });
    }));
    (0, vitest_1.it)("should return the coupon recalculation result when the coupon is removed", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, existingCart), { couponId: "coupon-123" }));
        mockRemoveProductFromCart.mockResolvedValue(updatedCart);
        mockRecalculateCartCoupon.mockResolvedValue({
            couponRemoved: true,
            couponMessage: "Invalid Cart Amount",
        });
        const result = yield (0, Cart_service_1.removeProductFromCartS)({ userId, bookId }, tx);
        (0, vitest_1.expect)(result).toEqual({
            couponRemoved: true,
            couponMessage: "Invalid Cart Amount",
        });
    }));
});
// ======================================================
// updateCart_S
// ======================================================
(0, vitest_1.describe)("updateCart_S", () => {
    (0, vitest_1.it)("should throw an error if the cart does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Cart_service_1.updateCart_S)(input, tx)).rejects.toThrow("Cart Not Found");
        (0, vitest_1.expect)(mockFindOnlyBookById).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if the product does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(existingCart);
        mockFindOnlyBookById.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Cart_service_1.updateCart_S)(input, tx)).rejects.toThrow("Product Not Found");
        (0, vitest_1.expect)(mockUpdateQuantity).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should update the product quantity and recalculate the coupon", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(existingCart);
        mockFindOnlyBookById.mockResolvedValue(product);
        mockUpdateQuantity.mockResolvedValue(updatedCart);
        const result = yield (0, Cart_service_1.updateCart_S)(input, tx);
        (0, vitest_1.expect)(mockFindOnlyBookById).toHaveBeenCalledWith(bookId, tx);
        (0, vitest_1.expect)(mockUpdateQuantity).toHaveBeenCalledWith({
            userId,
            bookId,
            quantity: 2,
            price: product.price,
        }, tx);
        (0, vitest_1.expect)(mockRecalculateCartCoupon).toHaveBeenCalledWith(userId, existingCart.couponId, updatedCart.subtotal, tx);
        (0, vitest_1.expect)(result).toEqual({ couponRemoved: false });
    }));
    (0, vitest_1.it)("should use quantity 1 if quantity is not provided", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(existingCart);
        mockFindOnlyBookById.mockResolvedValue(product);
        mockUpdateQuantity.mockResolvedValue(updatedCart);
        yield (0, Cart_service_1.updateCart_S)({ userId, bookId }, tx);
        (0, vitest_1.expect)(mockUpdateQuantity).toHaveBeenCalledWith({
            userId,
            bookId,
            quantity: 1,
            price: product.price,
        }, tx);
    }));
    (0, vitest_1.it)("should throw an error if quantity is less than 1", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(existingCart);
        mockFindOnlyBookById.mockResolvedValue(product);
        yield (0, vitest_1.expect)((0, Cart_service_1.updateCart_S)(Object.assign(Object.assign({}, input), { quantity: 0 }), tx)).rejects.toThrow("Invalid Quantity");
        (0, vitest_1.expect)(mockUpdateQuantity).not.toHaveBeenCalled();
    }));
});
// ======================================================
// addCouponToCartS
// ======================================================
(0, vitest_1.describe)("addCouponToCartS", () => {
    (0, vitest_1.it)("should throw an error if the coupon does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCouponByCode.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponCode: "INVALID" })).rejects.toThrow("Coupon Not Found");
        (0, vitest_1.expect)(mockGetCartByUserId).toHaveBeenCalledWith(userId);
    }));
    (0, vitest_1.it)("should throw an error if the cart does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCouponByCode.mockResolvedValue(coupon);
        mockGetCartByUserId.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponCode: coupon.code })).rejects.toThrow("Cart Not Found");
    }));
    (0, vitest_1.it)("should throw an error if a coupon is already applied", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCouponByCode.mockResolvedValue(coupon);
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, existingCart), { couponId: "another-coupon" }));
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponCode: coupon.code })).rejects.toThrow("Coupon Already Applied");
        (0, vitest_1.expect)(mockIsCouponValidForCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if the coupon is invalid for the cart", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCouponByCode.mockResolvedValue(coupon);
        mockGetCartByUserId.mockResolvedValue(existingCart);
        mockIsCouponValidForCart.mockReturnValue("Invalid Cart Amount");
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponCode: coupon.code })).rejects.toThrow("Invalid Cart Amount");
        (0, vitest_1.expect)(mockGetCouponUsage).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if the user exceeded the coupon usage limit", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCouponByCode.mockResolvedValue(coupon);
        mockGetCartByUserId.mockResolvedValue(existingCart);
        mockGetCouponUsage.mockResolvedValue(coupon.maxUsesPerUser);
        yield (0, vitest_1.expect)((0, Cart_service_1.addCouponToCartS)({ userId, couponCode: coupon.code })).rejects.toThrow("Coupon usage limit reached");
        (0, vitest_1.expect)(mockAddCouponToCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should apply the coupon and save the discount", () => __awaiter(void 0, void 0, void 0, function* () {
        const newCart = Object.assign(Object.assign({}, existingCart), { couponId: coupon.id });
        mockGetCouponByCode.mockResolvedValue(coupon);
        mockGetCartByUserId.mockResolvedValue(existingCart);
        mockCalculateCouponDiscount.mockReturnValue(discountResult);
        mockAddCouponToCart.mockResolvedValue(newCart);
        const result = yield (0, Cart_service_1.addCouponToCartS)({
            userId,
            couponCode: coupon.code,
        });
        (0, vitest_1.expect)(mockGetCouponByCode).toHaveBeenCalledWith(coupon.code);
        (0, vitest_1.expect)(mockGetCouponUsage).toHaveBeenCalledWith(userId, coupon.id);
        (0, vitest_1.expect)(mockCalculateCouponDiscount).toHaveBeenCalledWith(existingCart.subtotal, coupon);
        (0, vitest_1.expect)(mockAddCouponToCart).toHaveBeenCalledWith(userId, coupon.id, discountResult.discountAmount, discountResult.totalAfterCoupon);
        (0, vitest_1.expect)(result).toEqual({ cart: newCart });
    }));
});
// ======================================================
// removeCouponFromCartS
// ======================================================
(0, vitest_1.describe)("removeCouponFromCartS", () => {
    (0, vitest_1.it)("should throw an error if the cart does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, Cart_service_1.removeCouponFromCartS)(userId)).rejects.toThrow("Cart Not Found");
        (0, vitest_1.expect)(mockRemoveCouponFromCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should remove the coupon and restore the cart subtotal", () => __awaiter(void 0, void 0, void 0, function* () {
        const cartWithoutCoupon = Object.assign(Object.assign({}, existingCart), { couponId: null, discountAmount: new client_1.Prisma.Decimal(0) });
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, existingCart), { couponId: coupon.id }));
        mockRemoveCouponFromCart.mockResolvedValue(cartWithoutCoupon);
        const result = yield (0, Cart_service_1.removeCouponFromCartS)(userId);
        (0, vitest_1.expect)(mockRemoveCouponFromCart).toHaveBeenCalledWith(userId, existingCart.subtotal);
        (0, vitest_1.expect)(result).toEqual({ cart: cartWithoutCoupon });
    }));
});
//# sourceMappingURL=Cart.service.test.js.map