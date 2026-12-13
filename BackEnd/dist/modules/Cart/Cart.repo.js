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
exports.removeCouponFromCart = exports.addCouponToCart = exports.addProductToCart = exports.updateQuantity = exports.removeCart = exports.removeProductFromCart = exports.insertEmptyCart = exports.insertCart = exports.getCartByUserId = void 0;
const prisma_1 = require("../../config/prisma");
// export const findCartByUserId=async(userId:string,tx:Prisma.TransactionClient=prisma)=>{
//   return await tx.cart.findUnique({where:{userId}})
// }
const getCartByUserId = (userId_1, ...args_1) => __awaiter(void 0, [userId_1, ...args_1], void 0, function* (userId, tx = prisma_1.prisma) {
    return tx.cart.findUnique({
        where: { userId },
        include: {
            items: {
                select: {
                    id: true,
                    priceAtPurchase: true,
                    quantity: true,
                    book: {
                        select: {
                            id: true,
                            title: true,
                            coverImage: true,
                            price: true,
                            stock: true,
                        },
                    },
                },
            },
            coupon: {
                select: {
                    code: true
                }
            }
        },
    });
});
exports.getCartByUserId = getCartByUserId;
const insertCart = (cart_1, ...args_1) => __awaiter(void 0, [cart_1, ...args_1], void 0, function* (cart, tx = prisma_1.prisma) {
    const newCart = yield tx.cart.create({
        data: {
            userId: cart.userId,
            items: {
                create: {
                    book: {
                        connect: { id: cart.bookId },
                    },
                    quantity: 1,
                    priceAtPurchase: cart.price,
                },
            },
            subtotal: cart.price,
        },
        include: {
            items: true,
        },
    });
    return newCart;
});
exports.insertCart = insertCart;
const insertEmptyCart = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const newCart = yield prisma_1.prisma.cart.create({
        data: {
            userId: userId,
            items: {},
            subtotal: 0
        }
    });
    return newCart;
});
exports.insertEmptyCart = insertEmptyCart;
const removeProductFromCart = (userId_1, bookId_1, ...args_1) => __awaiter(void 0, [userId_1, bookId_1, ...args_1], void 0, function* (userId, bookId, tx = prisma_1.prisma) {
    const cart = yield tx.cart.findUnique({
        where: { userId },
        select: {
            id: true,
            items: {
                where: { bookId },
                select: {
                    id: true,
                    priceAtPurchase: true,
                    quantity: true
                }
            },
            subtotal: true
        }
    });
    const cartItem = cart === null || cart === void 0 ? void 0 : cart.items[0];
    if (!cartItem || !cart) {
        throw new Error("Product Not Found");
    }
    const itemTotal = cartItem.priceAtPurchase.mul(cartItem.quantity);
    const newSubtotal = cart.subtotal.sub(itemTotal);
    yield tx.cartItem.delete({ where: { id: cartItem.id } });
    return yield tx.cart.update({
        where: { id: cart.id },
        data: { subtotal: newSubtotal },
        select: { id: true, subtotal: true }
    });
});
exports.removeProductFromCart = removeProductFromCart;
const removeCart = (userId_1, ...args_1) => __awaiter(void 0, [userId_1, ...args_1], void 0, function* (userId, tx = prisma_1.prisma) {
    return yield tx.cart.delete({ where: { userId } });
});
exports.removeCart = removeCart;
const updateQuantity = (newCartItem_1, ...args_1) => __awaiter(void 0, [newCartItem_1, ...args_1], void 0, function* (newCartItem, tx = prisma_1.prisma) {
    const cart = yield tx.cart.findUnique({
        where: { userId: newCartItem.userId },
        select: {
            id: true,
            subtotal: true,
            items: {
                where: { bookId: newCartItem.bookId },
                select: {
                    id: true,
                    priceAtPurchase: true,
                    quantity: true,
                },
            },
        },
    });
    if (!cart) {
        throw new Error("Cart Not Found");
    }
    const cartItem = cart.items[0];
    if (!cartItem) {
        throw new Error("Product Not Found");
    }
    const quantity = newCartItem.quantity;
    const oldItemTotal = cartItem.priceAtPurchase.mul(cartItem.quantity);
    const newItemTotal = newCartItem.price.mul(quantity);
    const newSubtotal = cart.subtotal
        .sub(oldItemTotal)
        .plus(newItemTotal);
    yield tx.cartItem.update({
        where: { id: cartItem.id },
        data: {
            quantity,
            priceAtPurchase: newCartItem.price,
        },
    });
    return yield tx.cart.update({
        where: { id: cart.id },
        data: { subtotal: newSubtotal },
        select: {
            id: true,
            subtotal: true,
        },
    });
});
exports.updateQuantity = updateQuantity;
const addProductToCart = (cartItem_1, ...args_1) => __awaiter(void 0, [cartItem_1, ...args_1], void 0, function* (cartItem, tx = prisma_1.prisma) {
    return tx.cart.update({
        where: { userId: cartItem.userId },
        data: {
            items: {
                create: {
                    book: {
                        connect: {
                            id: cartItem.bookId,
                        },
                    },
                    quantity: cartItem.quantity,
                    priceAtPurchase: cartItem.price,
                },
            },
            subtotal: {
                increment: cartItem.price.mul(cartItem.quantity),
            },
        },
        select: {
            id: true,
            subtotal: true,
        },
    });
});
exports.addProductToCart = addProductToCart;
const addCouponToCart = (userId_1, couponId_1, discountAmount_1, totalAfterCoupon_1, ...args_1) => __awaiter(void 0, [userId_1, couponId_1, discountAmount_1, totalAfterCoupon_1, ...args_1], void 0, function* (userId, couponId, discountAmount, totalAfterCoupon, tx = prisma_1.prisma) {
    return yield tx.cart.update({
        where: { userId },
        data: { couponId: couponId, discountAmount: discountAmount, totalAfterCoupon: totalAfterCoupon }
    });
});
exports.addCouponToCart = addCouponToCart;
const removeCouponFromCart = (userId_1, totalAfterCoupon_1, ...args_1) => __awaiter(void 0, [userId_1, totalAfterCoupon_1, ...args_1], void 0, function* (userId, totalAfterCoupon, tx = prisma_1.prisma) {
    return yield tx.cart.update({
        where: { userId },
        data: { couponId: null, discountAmount: 0, totalAfterCoupon }
    });
});
exports.removeCouponFromCart = removeCouponFromCart;
//# sourceMappingURL=Cart.repo.js.map