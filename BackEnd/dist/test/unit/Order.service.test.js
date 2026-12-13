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
const { mockTransaction, mockGetCartByUserId, mockFindOrderBooks, mockUpdateStock, mockRemoveCart, mockGetCouponById, mockUseCoupon, mockAddCouponUsage, mockCheckQuantity, mockRecalculateOrderCoupon, mockCreateOrder, mockFindOrderById, mockGetOrders, mockGetOrdersByUserId, mockUpdateOrderPaymentStatus, mockUpdateOrderStatus, mockFindOrderByIdempotencyKey } = vitest_1.vi.hoisted(() => ({
    mockTransaction: vitest_1.vi.fn(),
    mockGetCartByUserId: vitest_1.vi.fn(),
    mockFindOrderBooks: vitest_1.vi.fn(),
    mockUpdateStock: vitest_1.vi.fn(),
    mockRemoveCart: vitest_1.vi.fn(),
    mockGetCouponById: vitest_1.vi.fn(),
    mockUseCoupon: vitest_1.vi.fn(),
    mockAddCouponUsage: vitest_1.vi.fn(),
    mockCheckQuantity: vitest_1.vi.fn(),
    mockRecalculateOrderCoupon: vitest_1.vi.fn(),
    mockCreateOrder: vitest_1.vi.fn(),
    mockFindOrderById: vitest_1.vi.fn(),
    mockGetOrders: vitest_1.vi.fn(),
    mockGetOrdersByUserId: vitest_1.vi.fn(),
    mockUpdateOrderPaymentStatus: vitest_1.vi.fn(),
    mockUpdateOrderStatus: vitest_1.vi.fn(),
    mockFindOrderByIdempotencyKey: vitest_1.vi.fn()
}));
vitest_1.vi.mock("../../config/prisma", () => ({
    prisma: {
        $transaction: mockTransaction,
    },
}));
vitest_1.vi.mock("../../modules/Cart/Cart.repo", () => ({
    getCartByUserId: mockGetCartByUserId,
    removeCart: mockRemoveCart,
}));
vitest_1.vi.mock("../../modules/Books/book.repo", () => ({
    findOrderBooks: mockFindOrderBooks,
    updateStock: mockUpdateStock,
}));
vitest_1.vi.mock("../../modules/Coupon/Coupon.repo", () => ({
    getCouponByCode: vitest_1.vi.fn(),
    getCouponById: mockGetCouponById,
    useCoupon: mockUseCoupon,
}));
vitest_1.vi.mock("../../modules/CouponUsage/CouponUsage.repo", () => ({
    getCouponUsageByUserIdAndCouponId: vitest_1.vi.fn(),
    addCouponUsage: mockAddCouponUsage,
}));
vitest_1.vi.mock("../../modules/Orders/helper/checkQuantity", () => ({
    checkQuantity: mockCheckQuantity,
}));
vitest_1.vi.mock("../../modules/Orders/helper/recalculateOrderCoupon", () => ({
    recalculateOrderCoupon: mockRecalculateOrderCoupon,
}));
vitest_1.vi.mock("../../modules/Orders/order.repo", () => ({
    createOrder: mockCreateOrder,
    findOrderById: mockFindOrderById,
    getOrders: mockGetOrders,
    getOrdersByUserId: mockGetOrdersByUserId,
    updateOrderPaymentStatus: mockUpdateOrderPaymentStatus,
    updateOrderStatus: mockUpdateOrderStatus,
    findOrderByIdempotencyKey: mockFindOrderByIdempotencyKey
}));
const order_service_1 = require("../../modules/Orders/order.service");
// ==================== Test Data ====================
const tx = {};
const userId = "user-123";
const orderId = "order-123";
const bookId = "book-123";
const couponId = "coupon-123";
const address = {
    fullName: "Test User",
    phone: "01000000000",
    city: "Cairo",
    street: "Test Street",
};
const book = {
    id: bookId,
    price: new client_1.Prisma.Decimal(100),
    title: "Test Book",
    coverImage: "book.jpg",
    stock: 10,
};
const cartItem = {
    book: {
        id: bookId,
    },
    quantity: 2,
};
const cart = {
    id: "cart-123",
    userId,
    couponId: null,
    items: [cartItem],
};
const createdOrder = {
    id: orderId,
    userId,
    totalPrice: new client_1.Prisma.Decimal(250),
};
const existingOrder = {
    id: orderId,
    userId,
    orderStatus: "PENDING",
    paymentStatus: "PENDING",
};
const coupon = {
    id: couponId,
    maxUsesPerUser: 3,
};
// ==================== Reset Mocks ====================
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
    mockGetCartByUserId.mockResolvedValue(cart);
    mockFindOrderBooks.mockResolvedValue([book]);
    mockCheckQuantity.mockResolvedValue(book);
    mockCreateOrder.mockResolvedValue(createdOrder);
    mockUpdateStock.mockResolvedValue(true);
    mockRemoveCart.mockResolvedValue({ success: true });
    mockGetCouponById.mockResolvedValue(coupon);
    mockUseCoupon.mockResolvedValue(true);
    mockAddCouponUsage.mockResolvedValue(true);
    mockRecalculateOrderCoupon.mockResolvedValue({
        couponRemoved: false,
        discountAmount: new client_1.Prisma.Decimal(0),
        totalAfterCoupon: new client_1.Prisma.Decimal(200),
    });
    mockTransaction.mockImplementation((callback) => __awaiter(void 0, void 0, void 0, function* () { return callback(tx); }));
});
// ======================================================
// createOrderS
// ======================================================
(0, vitest_1.describe)("createOrderWithoutPayS", () => {
    const idempotencyKey = "test-idempotency-key";
    (0, vitest_1.it)("should throw an error if the cart does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx)).rejects.toThrow("Cart Not Found");
        (0, vitest_1.expect)(mockFindOrderBooks).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockCreateOrder).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if the cart is empty", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, cart), { items: [] }));
        yield (0, vitest_1.expect)((0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx)).rejects.toThrow("Cart is empty");
        (0, vitest_1.expect)(mockFindOrderBooks).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockCreateOrder).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should check for an existing order using the idempotency key", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx);
        (0, vitest_1.expect)(mockFindOrderByIdempotencyKey).toHaveBeenCalledWith(userId, idempotencyKey, tx);
    }));
    (0, vitest_1.it)("should return the existing order if the idempotency key already exists", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOrderByIdempotencyKey.mockResolvedValue(createdOrder);
        const result = yield (0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx);
        (0, vitest_1.expect)(result).toEqual(createdOrder);
        (0, vitest_1.expect)(mockGetCartByUserId).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockFindOrderBooks).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockCreateOrder).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockUpdateStock).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockRemoveCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should get books using the cart item IDs", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx);
        (0, vitest_1.expect)(mockFindOrderBooks).toHaveBeenCalledWith([bookId], tx);
    }));
    (0, vitest_1.it)("should check the quantity of every cart item", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx);
        (0, vitest_1.expect)(mockCheckQuantity).toHaveBeenCalledWith([book], bookId, 2, userId);
    }));
    (0, vitest_1.it)("should create an order with the correct calculated data", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx);
        (0, vitest_1.expect)(mockCreateOrder).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            idempotencyKey,
            userId,
            subtotal: new client_1.Prisma.Decimal(200),
            discountAmount: new client_1.Prisma.Decimal(0),
            shippingCost: new client_1.Prisma.Decimal(50),
            totalPrice: new client_1.Prisma.Decimal(250),
            paymentMethod: "CASH",
            paymentStatus: "PENDING",
            orderStatus: "PENDING",
            orderShippingAddress: address,
            orderItems: [
                {
                    bookId,
                    quantity: 2,
                    priceAtPurchase: new client_1.Prisma.Decimal(100),
                    titleAtPurchase: book.title,
                    imageAtPurchase: book.coverImage,
                },
            ],
        }), tx);
    }));
    (0, vitest_1.it)("should update the stock of every cart item", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx);
        (0, vitest_1.expect)(mockUpdateStock).toHaveBeenCalledWith(bookId, 2, tx);
    }));
    (0, vitest_1.it)("should remove the cart after successfully creating the order", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx);
        (0, vitest_1.expect)(mockRemoveCart).toHaveBeenCalledWith(userId, tx);
    }));
    (0, vitest_1.it)("should return the created order", () => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield (0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx);
        (0, vitest_1.expect)(result).toEqual(createdOrder);
    }));
    (0, vitest_1.it)("should throw an error if stock could not be updated", () => __awaiter(void 0, void 0, void 0, function* () {
        mockUpdateStock.mockResolvedValue(false);
        yield (0, vitest_1.expect)((0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx)).rejects.toThrow("Insufficient stock");
        (0, vitest_1.expect)(mockRemoveCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should recalculate the coupon if the cart has a coupon", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, cart), { couponId }));
        yield (0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx);
        (0, vitest_1.expect)(mockRecalculateOrderCoupon).toHaveBeenCalledWith(userId, couponId, new client_1.Prisma.Decimal(200), tx);
    }));
    (0, vitest_1.it)("should throw an error if the coupon is no longer valid", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, cart), { couponId }));
        mockRecalculateOrderCoupon.mockResolvedValue({
            couponRemoved: true,
            couponMessage: "Invalid Cart Amount",
        });
        yield (0, vitest_1.expect)((0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx)).rejects.toThrow("Invalid Cart Amount");
        (0, vitest_1.expect)(mockCreateOrder).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if the coupon does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, cart), { couponId }));
        mockGetCouponById.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx)).rejects.toThrow("Coupon Not Found");
        (0, vitest_1.expect)(mockRemoveCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should use the coupon and add coupon usage after creating the order", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, cart), { couponId }));
        yield (0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx);
        (0, vitest_1.expect)(mockUseCoupon).toHaveBeenCalledWith(couponId, tx);
        (0, vitest_1.expect)(mockAddCouponUsage).toHaveBeenCalledWith(couponId, userId, coupon.maxUsesPerUser, tx);
    }));
    (0, vitest_1.it)("should throw an error if the coupon usage limit is reached", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, cart), { couponId }));
        mockUseCoupon.mockResolvedValue(false);
        yield (0, vitest_1.expect)((0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx)).rejects.toThrow("Coupon usage limit reached");
        (0, vitest_1.expect)(mockAddCouponUsage).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockRemoveCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if adding coupon usage for the user fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCartByUserId.mockResolvedValue(Object.assign(Object.assign({}, cart), { couponId }));
        mockAddCouponUsage.mockResolvedValue(false);
        yield (0, vitest_1.expect)((0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx)).rejects.toThrow("Coupon usage limit reached for this user");
        (0, vitest_1.expect)(mockRemoveCart).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should use a Prisma transaction if tx is not provided", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH");
        (0, vitest_1.expect)(mockTransaction).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(mockGetCartByUserId).toHaveBeenCalledWith(userId, tx);
        (0, vitest_1.expect)(mockCreateOrder).toHaveBeenCalledWith(vitest_1.expect.objectContaining({ idempotencyKey }), tx);
    }));
    (0, vitest_1.it)("should use the provided transaction without starting a new one", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, order_service_1.createOrderWithoutPayS)(userId, idempotencyKey, address, "CASH", tx);
        (0, vitest_1.expect)(mockTransaction).not.toHaveBeenCalled();
    }));
});
// ======================================================
// getOrdersS
// ======================================================
// describe("getOrdersS", () => {
//   it("should return all orders if the user is an admin", async () => {
//     const orders = [existingOrder];
//     mockGetOrders.mockResolvedValue(orders);
//     const result = await getOrdersS(userId, "admin");
//     expect(result).toEqual(orders);
//     expect(mockGetOrders).toHaveBeenCalledOnce();
//     expect(mockGetOrdersByUserId).not.toHaveBeenCalled();
//   });
//   it("should return only the user's orders if the user is not an admin", async () => {
//     const orders = [existingOrder];
//     mockGetOrdersByUserId.mockResolvedValue(orders);
//     const result = await getOrdersS(userId, "user");
//     expect(result).toEqual(orders);
//     expect(mockGetOrdersByUserId).toHaveBeenCalledWith(userId);
//     expect(mockGetOrders).not.toHaveBeenCalled();
//   });
// });
// ======================================================
// changeOrderStatusS
// ======================================================
(0, vitest_1.describe)("changeOrderStatusS", () => {
    (0, vitest_1.it)("should throw an error if the order does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOrderById.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, order_service_1.changeOrderStatusS)(orderId, "SHIPPED")).rejects.toThrow("Order Not Found");
        (0, vitest_1.expect)(mockUpdateOrderStatus).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should update payment status to COMPLETED when order is DELIVERED", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOrderById
            .mockResolvedValueOnce(existingOrder)
            .mockResolvedValueOnce(Object.assign(Object.assign({}, existingOrder), { orderStatus: "DELIVERED", paymentStatus: "COMPLETED" }));
        const result = yield (0, order_service_1.changeOrderStatusS)(orderId, "DELIVERED");
        (0, vitest_1.expect)(mockUpdateOrderPaymentStatus).toHaveBeenCalledWith(orderId, "COMPLETED");
        (0, vitest_1.expect)(mockUpdateOrderStatus).toHaveBeenCalledWith(orderId, "DELIVERED");
        (0, vitest_1.expect)(result).toEqual(Object.assign(Object.assign({}, existingOrder), { orderStatus: "DELIVERED", paymentStatus: "COMPLETED" }));
    }));
    (0, vitest_1.it)("should not update payment status if the order is not DELIVERED", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOrderById
            .mockResolvedValueOnce(existingOrder)
            .mockResolvedValueOnce(Object.assign(Object.assign({}, existingOrder), { orderStatus: "SHIPPED" }));
        yield (0, order_service_1.changeOrderStatusS)(orderId, "SHIPPED");
        (0, vitest_1.expect)(mockUpdateOrderPaymentStatus).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockUpdateOrderStatus).toHaveBeenCalledWith(orderId, "SHIPPED");
    }));
});
// ======================================================
// getOrderS
// ======================================================
(0, vitest_1.describe)("getOrderS", () => {
    (0, vitest_1.it)("should return the order for an admin", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOrderById.mockResolvedValue(existingOrder);
        const result = yield (0, order_service_1.getOrderS)(orderId, "admin-id", "admin");
        (0, vitest_1.expect)(result).toEqual(existingOrder);
        (0, vitest_1.expect)(mockFindOrderById).toHaveBeenCalledWith(orderId);
    }));
    (0, vitest_1.it)("should throw an error if the order does not exist for a regular user", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOrderById.mockResolvedValue(null);
        yield (0, vitest_1.expect)((0, order_service_1.getOrderS)(orderId, userId, "user")).rejects.toThrow("Order Not Found");
    }));
    (0, vitest_1.it)("should throw an error if the order belongs to another user", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOrderById.mockResolvedValue(Object.assign(Object.assign({}, existingOrder), { userId: "another-user" }));
        yield (0, vitest_1.expect)((0, order_service_1.getOrderS)(orderId, userId, "user")).rejects.toThrow("You are not authorized to view this order");
    }));
    (0, vitest_1.it)("should return the order if it belongs to the current user", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindOrderById.mockResolvedValue(existingOrder);
        const result = yield (0, order_service_1.getOrderS)(orderId, userId, "user");
        (0, vitest_1.expect)(result).toEqual(existingOrder);
    }));
});
//# sourceMappingURL=Order.service.test.js.map