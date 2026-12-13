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
// ==================== Mocks ====================
const { mockAddProductInCartS, mockUpdateCartS, mockGetCartS, mockRemoveProductFromCartS, } = vitest_1.vi.hoisted(() => ({
    mockAddProductInCartS: vitest_1.vi.fn(),
    mockUpdateCartS: vitest_1.vi.fn(),
    mockGetCartS: vitest_1.vi.fn(),
    mockRemoveProductFromCartS: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../modules/Cart/Cart.service", () => ({
    addProductInCart_S: mockAddProductInCartS,
    updateCart_S: mockUpdateCartS,
    getCartS: mockGetCartS,
    removeProductFromCartS: mockRemoveProductFromCartS,
}));
const Cart_controller_1 = require("../../modules/Cart/Cart.controller");
// ==================== Test Data ====================
const userId = "user-123";
const bookId = "book-123";
const cart = {
    id: "cart-123",
    userId,
    items: [],
};
// ==================== Helpers ====================
const createMocks = (user = { id: userId }, body = {}) => {
    const req = {
        user,
        body,
    };
    const res = {
        status: vitest_1.vi.fn().mockReturnThis(),
        json: vitest_1.vi.fn().mockReturnThis(),
    };
    const next = vitest_1.vi.fn();
    return { req, res, next };
};
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
});
// ======================================================
// addProductInCartC
// ======================================================
(0, vitest_1.describe)("addProductInCartC", () => {
    (0, vitest_1.it)("should add product to cart successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks({ id: userId }, { bookId, quantity: 2 });
        mockAddProductInCartS.mockResolvedValue(cart);
        yield (0, Cart_controller_1.addProductInCartC)(req, res, next);
        (0, vitest_1.expect)(mockAddProductInCartS).toHaveBeenCalledWith({
            bookId,
            userId,
            quantity: 2,
        });
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Product Added Successfully",
            data: cart,
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should use quantity 1 if quantity is not provided", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks({ id: userId }, { bookId });
        mockAddProductInCartS.mockResolvedValue(cart);
        yield (0, Cart_controller_1.addProductInCartC)(req, res, next);
        (0, vitest_1.expect)(mockAddProductInCartS).toHaveBeenCalledWith({
            bookId,
            userId,
            quantity: 1,
        });
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
    }));
    (0, vitest_1.it)("should pass an error to next if user is not logged in", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks(null, { bookId });
        yield (0, Cart_controller_1.addProductInCartC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            message: "You are not logged in",
            statusCode: 401,
            statusText: "failed",
        }));
        (0, vitest_1.expect)(mockAddProductInCartS).not.toHaveBeenCalled();
        (0, vitest_1.expect)(res.status).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass service errors to next", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks({ id: userId }, { bookId, quantity: 2 });
        const error = new Error("Product Not Found");
        mockAddProductInCartS.mockRejectedValue(error);
        yield (0, Cart_controller_1.addProductInCartC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
        (0, vitest_1.expect)(res.status).not.toHaveBeenCalled();
    }));
});
// ======================================================
// updateProductInCartC
// ======================================================
(0, vitest_1.describe)("updateProductInCartC", () => {
    (0, vitest_1.it)("should update product quantity successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks({ id: userId }, { bookId, quantity: 5 });
        mockUpdateCartS.mockResolvedValue(cart);
        yield (0, Cart_controller_1.updateProductInCartC)(req, res, next);
        (0, vitest_1.expect)(mockUpdateCartS).toHaveBeenCalledWith({
            bookId,
            userId,
            quantity: 5,
        });
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Product Updated Successfully",
            data: cart,
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should use quantity 1 if quantity is not provided", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks({ id: userId }, { bookId });
        mockUpdateCartS.mockResolvedValue(cart);
        yield (0, Cart_controller_1.updateProductInCartC)(req, res, next);
        (0, vitest_1.expect)(mockUpdateCartS).toHaveBeenCalledWith({
            bookId,
            userId,
            quantity: 1,
        });
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
    }));
    (0, vitest_1.it)("should pass an error to next if user is not logged in", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks(null, { bookId });
        yield (0, Cart_controller_1.updateProductInCartC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            message: "You are not logged in",
            statusCode: 401,
            statusText: "failed",
        }));
        (0, vitest_1.expect)(mockUpdateCartS).not.toHaveBeenCalled();
        (0, vitest_1.expect)(res.status).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass service errors to next", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks({ id: userId }, { bookId, quantity: 5 });
        const error = new Error("Product Not Found");
        mockUpdateCartS.mockRejectedValue(error);
        yield (0, Cart_controller_1.updateProductInCartC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
        (0, vitest_1.expect)(res.status).not.toHaveBeenCalled();
    }));
});
// ======================================================
// getCartC
// ======================================================
(0, vitest_1.describe)("getCartC", () => {
    (0, vitest_1.it)("should return user's cart successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks();
        mockGetCartS.mockResolvedValue(cart);
        yield (0, Cart_controller_1.getCartC)(req, res, next);
        (0, vitest_1.expect)(mockGetCartS).toHaveBeenCalledWith(userId);
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Cart Found Successfully",
            data: cart,
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass an error to next if user is not logged in", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks(null);
        yield (0, Cart_controller_1.getCartC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            message: "You are not logged in",
            statusCode: 401,
            statusText: "failed",
        }));
        (0, vitest_1.expect)(mockGetCartS).not.toHaveBeenCalled();
        (0, vitest_1.expect)(res.status).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass service errors to next", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks();
        const error = new Error("Something went wrong");
        mockGetCartS.mockRejectedValue(error);
        yield (0, Cart_controller_1.getCartC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
        (0, vitest_1.expect)(res.status).not.toHaveBeenCalled();
    }));
});
// ======================================================
// removeProductFromCartC
// ======================================================
(0, vitest_1.describe)("removeProductFromCartC", () => {
    (0, vitest_1.it)("should remove product from cart successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks({ id: userId }, { bookId });
        mockRemoveProductFromCartS.mockResolvedValue(cart);
        yield (0, Cart_controller_1.removeProductFromCartC)(req, res, next);
        (0, vitest_1.expect)(mockRemoveProductFromCartS).toHaveBeenCalledWith({
            bookId,
            userId,
        });
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Product Deletd Successfully",
            data: cart,
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass an error to next if user is not logged in", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks(null, { bookId });
        yield (0, Cart_controller_1.removeProductFromCartC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            message: "You are not logged in",
            statusCode: 401,
            statusText: "failed",
        }));
        (0, vitest_1.expect)(mockRemoveProductFromCartS).not.toHaveBeenCalled();
        (0, vitest_1.expect)(res.status).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass service errors to next", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks({ id: userId }, { bookId });
        const error = new Error("Something went wrong");
        mockRemoveProductFromCartS.mockRejectedValue(error);
        yield (0, Cart_controller_1.removeProductFromCartC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
        (0, vitest_1.expect)(res.status).not.toHaveBeenCalled();
    }));
});
//# sourceMappingURL=Cart.controller.test.js.map