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
const Cart_repo_1 = require("../../modules/Cart/Cart.repo");
const client_1 = require("../../generated/prisma/client");
// import { findCartByUserId } from "../../modules/Cart/Cart.repo";
const { mockCartFindUnique, mockCartCreate, mockCartUpdate, mockCartItemDelete, mockCartDelete, mockTransaction, mockCartItemUpdate } = vitest_1.vi.hoisted(() => ({
    mockCartFindUnique: vitest_1.vi.fn(),
    mockCartCreate: vitest_1.vi.fn(),
    mockCartUpdate: vitest_1.vi.fn(),
    mockCartItemDelete: vitest_1.vi.fn(),
    mockTransaction: vitest_1.vi.fn(),
    mockCartDelete: vitest_1.vi.fn(),
    mockCartItemUpdate: vitest_1.vi.fn()
}));
const Cart_repo_2 = require("../../modules/Cart/Cart.repo");
vitest_1.vi.mock("../../config/prisma", () => ({
    prisma: {
        cart: {
            findUnique: mockCartFindUnique,
            create: mockCartCreate,
            update: mockCartUpdate,
            delete: mockCartDelete
        },
        cartItem: {
            delete: mockCartItemDelete,
            update: mockCartItemUpdate
        },
        $transaction: mockTransaction,
    },
}));
(0, vitest_1.describe)("getCartByUserId", () => {
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
    });
    (0, vitest_1.it)("should return the cart with its items and book details", () => __awaiter(void 0, void 0, void 0, function* () {
        const userId = "user-1";
        const cart = {
            id: "cart-1",
            userId,
            subtotal: 200,
            items: [
                {
                    id: "item-1",
                    priceAtPurchase: 100,
                    quantity: 2,
                    book: {
                        id: "book-1",
                        title: "Clean Code",
                        coverImage: "cover.jpg",
                        price: 120,
                        stock: 10,
                    },
                },
            ],
        };
        mockCartFindUnique.mockResolvedValue(cart);
        const result = yield (0, Cart_repo_1.getCartByUserId)(userId);
        (0, vitest_1.expect)(mockCartFindUnique).toHaveBeenCalledWith({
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
            },
        });
        (0, vitest_1.expect)(result).toEqual(cart);
    }));
    (0, vitest_1.it)("should return null if the cart does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        const userId = "user-1";
        mockCartFindUnique.mockResolvedValue(null);
        const result = yield (0, Cart_repo_1.getCartByUserId)(userId);
        (0, vitest_1.expect)(mockCartFindUnique).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            where: { userId },
        }));
        (0, vitest_1.expect)(result).toBeNull();
    }));
});
(0, vitest_1.describe)("insertCart", () => {
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
    });
    (0, vitest_1.it)("should create a cart with the given book and return its items", () => __awaiter(void 0, void 0, void 0, function* () {
        const cartInput = {
            userId: "user-1",
            bookId: "book-1",
            price: new client_1.Prisma.Decimal(100),
            quantity: 1,
        };
        const createdCart = {
            id: "cart-1",
            userId: "user-1",
            subtotal: new client_1.Prisma.Decimal(100),
            items: [
                {
                    id: "item-1",
                    bookId: "book-1",
                    quantity: 1,
                    priceAtPurchase: new client_1.Prisma.Decimal(100),
                },
            ],
        };
        mockCartCreate.mockResolvedValue(createdCart);
        const result = yield (0, Cart_repo_1.insertCart)(cartInput);
        (0, vitest_1.expect)(mockCartCreate).toHaveBeenCalledWith({
            data: {
                userId: cartInput.userId,
                items: {
                    create: {
                        book: {
                            connect: { id: cartInput.bookId },
                        },
                        quantity: 1,
                        priceAtPurchase: cartInput.price,
                    },
                },
                subtotal: cartInput.price,
            },
            include: {
                items: true,
            },
        });
        (0, vitest_1.expect)(result).toEqual(createdCart);
        (0, vitest_1.expect)(result.items).toEqual(createdCart.items);
    }));
    (0, vitest_1.it)("should use the provided transaction client", () => __awaiter(void 0, void 0, void 0, function* () {
        const cartInput = {
            userId: "user-1",
            bookId: "book-1",
            price: new client_1.Prisma.Decimal(100),
            quantity: 1,
        };
        const createdCart = {
            id: "cart-1",
            userId: "user-1",
            subtotal: new client_1.Prisma.Decimal(100),
            items: [
                {
                    id: "item-1",
                    bookId: "book-1",
                    quantity: 1,
                    priceAtPurchase: new client_1.Prisma.Decimal(100),
                },
            ],
        };
        const tx = {
            cart: {
                create: vitest_1.vi.fn().mockResolvedValue(createdCart),
            },
        };
        const result = yield (0, Cart_repo_1.insertCart)(cartInput, tx);
        (0, vitest_1.expect)(tx.cart.create).toHaveBeenCalledWith({
            data: {
                userId: cartInput.userId,
                items: {
                    create: {
                        book: {
                            connect: { id: cartInput.bookId },
                        },
                        quantity: 1,
                        priceAtPurchase: cartInput.price,
                    },
                },
                subtotal: cartInput.price,
            },
            include: {
                items: true,
            },
        });
        (0, vitest_1.expect)(result).toEqual(createdCart);
        (0, vitest_1.expect)(result.items).toEqual(createdCart.items);
        (0, vitest_1.expect)(mockCartCreate).not.toHaveBeenCalled();
    }));
});
(0, vitest_1.describe)("insertEmptyCart", () => {
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
    });
    (0, vitest_1.it)("should create an empty cart for the user", () => __awaiter(void 0, void 0, void 0, function* () {
        const userId = "user-1";
        const createdCart = {
            id: "cart-1",
            userId,
            subtotal: new client_1.Prisma.Decimal(0),
        };
        mockCartCreate.mockResolvedValue(createdCart);
        const result = yield (0, Cart_repo_1.insertEmptyCart)(userId);
        (0, vitest_1.expect)(mockCartCreate).toHaveBeenCalledWith({
            data: {
                userId,
                items: {},
                subtotal: 0,
            },
        });
        (0, vitest_1.expect)(result).toEqual(createdCart);
    }));
    (0, vitest_1.it)("should propagate an error if creating the cart fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const userId = "user-1";
        const error = new Error("Database error");
        mockCartCreate.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Cart_repo_1.insertEmptyCart)(userId)).rejects.toThrow("Database error");
    }));
});
(0, vitest_1.describe)("removeProductFromCart", () => {
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
        mockTransaction.mockImplementation((callback) => __awaiter(void 0, void 0, void 0, function* () {
            return callback({
                cart: {
                    findUnique: mockCartFindUnique,
                    update: mockCartUpdate,
                },
                cartItem: {
                    delete: mockCartItemDelete,
                },
            });
        }));
    });
    (0, vitest_1.it)("should remove the product and update the cart subtotal", () => __awaiter(void 0, void 0, void 0, function* () {
        const userId = "user-1";
        const bookId = "book-1";
        const cart = {
            id: "cart-1",
            subtotal: new client_1.Prisma.Decimal(300),
            items: [
                {
                    id: "item-1",
                    priceAtPurchase: new client_1.Prisma.Decimal(100),
                    quantity: 2,
                },
            ],
        };
        const updatedCart = {
            id: "cart-1",
            subtotal: new client_1.Prisma.Decimal(100),
        };
        mockCartFindUnique.mockResolvedValue(cart);
        mockCartItemDelete.mockResolvedValue({});
        mockCartUpdate.mockResolvedValue(updatedCart);
        const result = yield (0, Cart_repo_1.removeProductFromCart)(userId, bookId);
        (0, vitest_1.expect)(mockCartFindUnique).toHaveBeenCalledWith({
            where: { userId },
            select: {
                id: true,
                items: {
                    where: { bookId },
                    select: {
                        id: true,
                        priceAtPurchase: true,
                        quantity: true,
                    },
                },
                subtotal: true,
            },
        });
        (0, vitest_1.expect)(mockCartItemDelete).toHaveBeenCalledWith({
            where: { id: "item-1" },
        });
        (0, vitest_1.expect)(mockCartUpdate).toHaveBeenCalledWith({
            where: { id: "cart-1" },
            data: {
                subtotal: new client_1.Prisma.Decimal(100),
            },
        });
        (0, vitest_1.expect)(result).toEqual(updatedCart);
    }));
    (0, vitest_1.it)("should throw an error if the product is not in the cart", () => __awaiter(void 0, void 0, void 0, function* () {
        const userId = "user-1";
        const bookId = "book-1";
        const cart = {
            id: "cart-1",
            subtotal: new client_1.Prisma.Decimal(300),
            items: [],
        };
        mockCartFindUnique.mockResolvedValue(cart);
        yield (0, vitest_1.expect)((0, Cart_repo_1.removeProductFromCart)(userId, bookId)).rejects.toThrow("Product Not Found");
        (0, vitest_1.expect)(mockCartItemDelete).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockCartUpdate).not.toHaveBeenCalled();
    }));
});
(0, vitest_1.describe)("removeCart", () => {
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
    });
    (0, vitest_1.it)("should delete the cart by userId", () => __awaiter(void 0, void 0, void 0, function* () {
        const userId = "user-1";
        const deletedCart = {
            id: "cart-1",
            userId,
            subtotal: new client_1.Prisma.Decimal(100),
        };
        mockCartDelete.mockResolvedValue(deletedCart);
        const result = yield (0, Cart_repo_1.removeCart)(userId);
        (0, vitest_1.expect)(mockCartDelete).toHaveBeenCalledWith({
            where: { userId },
        });
        (0, vitest_1.expect)(result).toEqual(deletedCart);
    }));
    (0, vitest_1.it)("should use the provided transaction client", () => __awaiter(void 0, void 0, void 0, function* () {
        const userId = "user-1";
        const deletedCart = {
            id: "cart-1",
            userId,
            subtotal: new client_1.Prisma.Decimal(100),
        };
        const tx = {
            cart: {
                delete: vitest_1.vi.fn().mockResolvedValue(deletedCart),
            },
        };
        const result = yield (0, Cart_repo_1.removeCart)(userId, tx);
        (0, vitest_1.expect)(tx.cart.delete).toHaveBeenCalledWith({
            where: { userId },
        });
        (0, vitest_1.expect)(result).toEqual(deletedCart);
        (0, vitest_1.expect)(mockCartDelete).not.toHaveBeenCalled();
    }));
});
(0, vitest_1.describe)("updateQuantity", () => {
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
        mockTransaction.mockImplementation((callback) => __awaiter(void 0, void 0, void 0, function* () {
            return callback({
                cart: {
                    findUnique: mockCartFindUnique,
                    update: mockCartUpdate,
                },
                cartItem: {
                    delete: mockCartItemDelete,
                    update: mockCartItemUpdate,
                },
            });
        }));
    });
    (0, vitest_1.it)("should update the item quantity and price and recalculate subtotal", () => __awaiter(void 0, void 0, void 0, function* () {
        const cartInput = {
            userId: "user-1",
            bookId: "book-1",
            price: new client_1.Prisma.Decimal(120),
            quantity: 3,
        };
        const cart = {
            id: "cart-1",
            subtotal: new client_1.Prisma.Decimal(300),
            items: [
                {
                    id: "item-1",
                    priceAtPurchase: new client_1.Prisma.Decimal(100),
                    quantity: 2,
                    bookId: "book-1",
                },
            ],
        };
        const updatedCart = {
            id: "cart-1",
            subtotal: new client_1.Prisma.Decimal(460),
        };
        mockCartFindUnique.mockResolvedValue(cart);
        mockCartItemUpdate.mockResolvedValue({
            id: "item-1",
            quantity: 3,
            priceAtPurchase: new client_1.Prisma.Decimal(120),
        });
        mockCartUpdate.mockResolvedValue(updatedCart);
        const result = yield (0, Cart_repo_1.updateQuantity)(cartInput);
        (0, vitest_1.expect)(mockCartFindUnique).toHaveBeenCalledWith({
            where: { userId: cartInput.userId },
            select: {
                id: true,
                items: {
                    where: { bookId: cartInput.bookId },
                    select: {
                        id: true,
                        priceAtPurchase: true,
                        quantity: true,
                    },
                },
                subtotal: true,
            },
        });
        (0, vitest_1.expect)(mockCartItemUpdate).toHaveBeenCalledWith({
            where: { id: "item-1" },
            data: {
                quantity: 3,
                priceAtPurchase: cartInput.price,
            },
        });
        (0, vitest_1.expect)(mockCartUpdate).toHaveBeenCalledWith({
            where: { id: "cart-1" },
            data: {
                subtotal: new client_1.Prisma.Decimal(460),
            },
            select: {
                id: true,
                subtotal: true,
            },
        });
        (0, vitest_1.expect)(result).toEqual(updatedCart);
    }));
    (0, vitest_1.it)("should throw an error if the product is not in the cart", () => __awaiter(void 0, void 0, void 0, function* () {
        const cartInput = {
            userId: "user-1",
            bookId: "book-1",
            price: new client_1.Prisma.Decimal(120),
            quantity: 3,
        };
        const cart = {
            id: "cart-1",
            subtotal: new client_1.Prisma.Decimal(300),
            items: [],
        };
        mockCartFindUnique.mockResolvedValue(cart);
        yield (0, vitest_1.expect)((0, Cart_repo_1.updateQuantity)(cartInput)).rejects.toThrow("Product Not Found");
        (0, vitest_1.expect)(mockCartItemUpdate).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockCartUpdate).not.toHaveBeenCalled();
    }));
});
(0, vitest_1.describe)("addProductToCart", () => {
    (0, vitest_1.beforeEach)(() => {
        vitest_1.vi.clearAllMocks();
    });
    (0, vitest_1.it)("should add the product and increment the cart subtotal", () => __awaiter(void 0, void 0, void 0, function* () {
        const cartInput = {
            userId: "user-1",
            bookId: "book-1",
            price: new client_1.Prisma.Decimal(120),
            quantity: 3,
        };
        const updatedCart = {
            id: "cart-1",
            userId: "user-1",
            subtotal: new client_1.Prisma.Decimal(660),
        };
        mockCartUpdate.mockResolvedValue(updatedCart);
        const result = yield (0, Cart_repo_1.addProductToCart)(cartInput);
        (0, vitest_1.expect)(mockCartUpdate).toHaveBeenCalledWith({
            where: {
                userId: cartInput.userId,
            },
            data: {
                items: {
                    create: {
                        book: {
                            connect: {
                                id: cartInput.bookId,
                            },
                        },
                        quantity: cartInput.quantity,
                        priceAtPurchase: cartInput.price,
                    },
                },
                subtotal: {
                    increment: new client_1.Prisma.Decimal(360),
                },
            },
            select: {
                id: true,
                subtotal: true,
            },
        });
        (0, vitest_1.expect)(result).toEqual(updatedCart);
    }));
});
const userId = "user-123";
const couponId = "coupon-123";
const discountAmount = new client_1.Prisma.Decimal(20);
const totalAfterCoupon = new client_1.Prisma.Decimal(100);
const updatedCart = {
    userId,
    couponId,
    discountAmount,
    totalAfterCoupon
};
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
});
(0, vitest_1.describe)("addCouponToCart", () => {
    (0, vitest_1.it)("should update cart with couponId and discountAmount", () => __awaiter(void 0, void 0, void 0, function* () {
        mockCartUpdate.mockResolvedValue(updatedCart);
        const result = yield (0, Cart_repo_2.addCouponToCart)(userId, couponId, discountAmount, totalAfterCoupon);
        (0, vitest_1.expect)(mockCartUpdate).toHaveBeenCalledWith({
            where: {
                userId,
            },
            data: {
                couponId,
                discountAmount,
            },
        });
        (0, vitest_1.expect)(result).toEqual(updatedCart);
    }));
    (0, vitest_1.it)("should throw an error if Prisma update fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockCartUpdate.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Cart_repo_2.addCouponToCart)(userId, couponId, discountAmount, totalAfterCoupon)).rejects.toThrow("Database Error");
    }));
});
//# sourceMappingURL=Cart.repo.test.js.map