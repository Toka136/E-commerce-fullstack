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
exports.removeCouponFromCartS = exports.addCouponToCartS = exports.updateCart_S = exports.removeProductFromCartS = exports.getCartS = exports.addProductInCart_S = void 0;
const Cart_repo_1 = require("./Cart.repo");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const book_repo_1 = require("../Books/book.repo");
const Coupon_repo_1 = require("../Coupon/Coupon.repo");
const CouponUsage_repo_1 = require("../CouponUsage/CouponUsage.repo");
const couponvalidation_discount_1 = require("../Coupon/utils/couponvalidation&discount");
const prisma_1 = require("../../config/prisma");
const recalculateCartCoupon_1 = require("./helper/recalculateCartCoupon");
const addProductInCart_S = (_a, tx_1) => __awaiter(void 0, [_a, tx_1], void 0, function* ({ bookId, userId, quantity }, tx) {
    const execute = (transaction) => __awaiter(void 0, void 0, void 0, function* () {
        const product = yield (0, book_repo_1.findOnlyBookById)(bookId, transaction);
        if (!product) {
            throw new errorClass_1.default("Product Not Found", 404, responseStatus_1.responseStatus.FAILED);
        }
        const newQuantity = quantity !== null && quantity !== void 0 ? quantity : 1;
        if (newQuantity < 1) {
            throw new errorClass_1.default("Invalid Quantity", 400, responseStatus_1.responseStatus.FAILED);
        }
        const existingCart = yield (0, Cart_repo_1.getCartByUserId)(userId, transaction);
        // No cart exists: create a new cart
        if (!existingCart) {
            if (newQuantity > product.stock) {
                throw new errorClass_1.default("Out of Stock", 400, responseStatus_1.responseStatus.FAILED);
            }
            const newCart = yield (0, Cart_repo_1.insertCart)({
                userId,
                bookId,
                quantity: newQuantity,
                price: product.price,
            }, transaction);
            return { cart: newCart };
        }
        const cartItem = existingCart.items.find((item) => item.book.id === bookId);
        let updatedCart;
        // Product already exists: update quantity
        if (cartItem) {
            const totalQuantity = cartItem.quantity + newQuantity;
            if (totalQuantity > product.stock) {
                throw new errorClass_1.default("Out of Stock", 400, responseStatus_1.responseStatus.FAILED);
            }
            updatedCart = yield (0, Cart_repo_1.updateQuantity)({
                userId,
                bookId,
                quantity: totalQuantity,
                price: product.price,
            }, transaction);
        }
        else {
            // Product doesn't exist: add new item
            if (newQuantity > product.stock) {
                throw new errorClass_1.default("Out of Stock", 400, responseStatus_1.responseStatus.FAILED);
            }
            updatedCart = yield (0, Cart_repo_1.addProductToCart)({
                userId,
                bookId,
                quantity: newQuantity,
                price: product.price,
            }, transaction);
        }
        const couponResult = yield (0, recalculateCartCoupon_1.recalculateCartCoupon)(userId, existingCart.couponId, updatedCart.subtotal, transaction);
        return Object.assign({ message: "Cart updated successfully" }, couponResult);
    });
    if (tx) {
        return execute(tx);
    }
    return prisma_1.prisma.$transaction((transaction) => __awaiter(void 0, void 0, void 0, function* () {
        return execute(transaction);
    }));
});
exports.addProductInCart_S = addProductInCart_S;
const getCartS = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const cart = yield (0, Cart_repo_1.getCartByUserId)(userId);
    if (!cart) {
        const newCart = yield (0, Cart_repo_1.insertEmptyCart)(userId);
        return newCart;
    }
    return cart;
});
exports.getCartS = getCartS;
const removeProductFromCartS = (_a, tx_1) => __awaiter(void 0, [_a, tx_1], void 0, function* ({ bookId, userId }, tx) {
    const execute = (transaction) => __awaiter(void 0, void 0, void 0, function* () {
        const existingCart = yield (0, Cart_repo_1.getCartByUserId)(userId, transaction);
        if (!existingCart) {
            throw new errorClass_1.default("Cart Not Found", 404, responseStatus_1.responseStatus.FAILED);
        }
        // Remove product and recalculate subtotal
        const updatedCart = yield (0, Cart_repo_1.removeProductFromCart)(userId, bookId, transaction);
        const couponResult = yield (0, recalculateCartCoupon_1.recalculateCartCoupon)(userId, existingCart.couponId, updatedCart.subtotal, transaction);
        return couponResult !== null && couponResult !== void 0 ? couponResult : { cart: updatedCart };
    });
    if (tx) {
        return execute(tx);
    }
    return prisma_1.prisma.$transaction((transaction) => __awaiter(void 0, void 0, void 0, function* () {
        return execute(transaction);
    }));
});
exports.removeProductFromCartS = removeProductFromCartS;
const updateCart_S = (_a, tx_1) => __awaiter(void 0, [_a, tx_1], void 0, function* ({ bookId, userId, quantity }, tx) {
    const execute = (transaction) => __awaiter(void 0, void 0, void 0, function* () {
        const existingCart = yield (0, Cart_repo_1.getCartByUserId)(userId, transaction);
        if (!existingCart) {
            throw new errorClass_1.default("Cart Not Found", 404, responseStatus_1.responseStatus.FAILED);
        }
        const product = yield (0, book_repo_1.findOnlyBookById)(bookId, transaction);
        if (!product) {
            throw new errorClass_1.default("Product Not Found", 404, responseStatus_1.responseStatus.FAILED);
        }
        const newQuantity = quantity !== null && quantity !== void 0 ? quantity : 1;
        if (newQuantity < 1) {
            throw new errorClass_1.default("Invalid Quantity", 400, responseStatus_1.responseStatus.FAILED);
        }
        const updatedCart = yield (0, Cart_repo_1.updateQuantity)({
            userId,
            bookId,
            quantity: newQuantity,
            price: product.price,
        }, transaction);
        const couponResult = yield (0, recalculateCartCoupon_1.recalculateCartCoupon)(userId, existingCart.couponId, updatedCart.subtotal, transaction);
        return couponResult !== null && couponResult !== void 0 ? couponResult : { cart: updatedCart };
    });
    if (tx) {
        return execute(tx);
    }
    return prisma_1.prisma.$transaction((transaction) => __awaiter(void 0, void 0, void 0, function* () {
        return execute(transaction);
    }));
});
exports.updateCart_S = updateCart_S;
const addCouponToCartS = (_a) => __awaiter(void 0, [_a], void 0, function* ({ userId, couponCode }) {
    const coupon = yield (0, Coupon_repo_1.getCouponByCode)(couponCode);
    const cart = yield (0, Cart_repo_1.getCartByUserId)(userId);
    if (!coupon) {
        throw new errorClass_1.default("Coupon Not Found", 404, responseStatus_1.responseStatus.FAILED);
    }
    if (!cart) {
        throw new errorClass_1.default("Cart Not Found", 404, responseStatus_1.responseStatus.FAILED);
    }
    if (cart === null || cart === void 0 ? void 0 : cart.couponId) {
        throw new errorClass_1.default("Coupon Already Applied", 400, responseStatus_1.responseStatus.FAILED);
    }
    const errorMessage = (0, couponvalidation_discount_1.isCouponValidForCart)(coupon, cart.subtotal);
    if (errorMessage) {
        throw new errorClass_1.default(errorMessage, 400, responseStatus_1.responseStatus.FAILED);
    }
    const usageCount = yield (0, CouponUsage_repo_1.getCouponUsageByUserIdAndCouponId)(userId, coupon.id);
    console.log("usageCount", usageCount);
    console.log("coupon.maxUsesPerUser", coupon.maxUsesPerUser);
    if ((usageCount === null || usageCount === void 0 ? void 0 : usageCount.usageCount) >= coupon.maxUsesPerUser) {
        console.log("error");
        throw new errorClass_1.default("Coupon usage limit reached", 400, responseStatus_1.responseStatus.FAILED);
    }
    const { discountAmount, totalAfterCoupon } = (0, couponvalidation_discount_1.calculateCouponDiscount)(cart.subtotal, coupon);
    const newCart = yield (0, Cart_repo_1.addCouponToCart)(userId, coupon.id, discountAmount, totalAfterCoupon);
    return {
        cart: newCart,
    };
});
exports.addCouponToCartS = addCouponToCartS;
const removeCouponFromCartS = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const cart = yield (0, Cart_repo_1.getCartByUserId)(userId);
    if (!cart) {
        throw new errorClass_1.default("Cart Not Found", 404, responseStatus_1.responseStatus.FAILED);
    }
    const totalAfterCoupon = cart.subtotal;
    const newCart = yield (0, Cart_repo_1.removeCouponFromCart)(userId, totalAfterCoupon);
    return {
        cart: newCart,
    };
});
exports.removeCouponFromCartS = removeCouponFromCartS;
//# sourceMappingURL=Cart.service.js.map