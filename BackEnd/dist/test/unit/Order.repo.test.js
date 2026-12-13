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
const { mockCreate, mockFindMany, mockFindUnique, mockUpdate, } = vitest_1.vi.hoisted(() => ({
    mockCreate: vitest_1.vi.fn(),
    mockFindMany: vitest_1.vi.fn(),
    mockFindUnique: vitest_1.vi.fn(),
    mockUpdate: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../config/prisma", () => ({
    prisma: {
        order: {
            create: mockCreate,
            findMany: mockFindMany,
            findUnique: mockFindUnique,
            update: mockUpdate,
        },
    },
}));
const order_repo_1 = require("../../modules/Orders/order.repo");
// ==================== Test Data ====================
const userId = "user-123";
const orderId = "order-123";
const orderData = {
    userId,
    subtotal: new client_1.Prisma.Decimal(300),
    discountAmount: new client_1.Prisma.Decimal(30),
    shippingCost: new client_1.Prisma.Decimal(20),
    totalPrice: new client_1.Prisma.Decimal(290),
    couponCode: "SAVE10",
    paymentMethod: "CASH",
    paymentStatus: "PENDING",
    orderStatus: "PENDING",
    orderItems: [
        {
            bookId: "book-123",
            quantity: 2,
            price: new client_1.Prisma.Decimal(150),
        },
    ],
    orderShippingAddress: {
        fullName: "Test User",
        phone: "01000000000",
        city: "Cairo",
        street: "Test Street",
    },
};
const createdOrder = Object.assign({ id: orderId }, orderData);
const tx = {
    order: {
        create: mockCreate,
    },
};
// ==================== Reset Mocks ====================
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
});
// ======================================================
// createOrder
// ======================================================
(0, vitest_1.describe)("createOrder", () => {
    (0, vitest_1.it)("should create an order with the correct data", () => __awaiter(void 0, void 0, void 0, function* () {
        mockCreate.mockResolvedValue(createdOrder);
        const result = yield (0, order_repo_1.createOrder)(orderData, tx);
        (0, vitest_1.expect)(result).toEqual(createdOrder);
        (0, vitest_1.expect)(mockCreate).toHaveBeenCalledWith({
            data: {
                userId: orderData.userId,
                subtotal: orderData.subtotal,
                discountAmount: orderData.discountAmount,
                shippingCost: orderData.shippingCost,
                totalPrice: orderData.totalPrice,
                couponCode: orderData.couponCode,
                paymentMethod: orderData.paymentMethod,
                paymentStatus: orderData.paymentStatus,
                orderStatus: orderData.orderStatus,
                orderItems: {
                    create: orderData.orderItems,
                },
                orderShippingAddress: {
                    create: orderData.orderShippingAddress,
                },
            },
            include: {
                orderItems: true,
                orderShippingAddress: true,
            },
        });
    }));
    (0, vitest_1.it)("should use null if couponCode is undefined", () => __awaiter(void 0, void 0, void 0, function* () {
        mockCreate.mockResolvedValue(createdOrder);
        const orderWithoutCoupon = Object.assign(Object.assign({}, orderData), { couponCode: undefined });
        yield (0, order_repo_1.createOrder)(orderWithoutCoupon, tx);
        (0, vitest_1.expect)(mockCreate).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            data: vitest_1.expect.objectContaining({
                couponCode: null,
            }),
        }));
    }));
    (0, vitest_1.it)("should use the provided transaction", () => __awaiter(void 0, void 0, void 0, function* () {
        mockCreate.mockResolvedValue(createdOrder);
        yield (0, order_repo_1.createOrder)(orderData, tx);
        (0, vitest_1.expect)(mockCreate).toHaveBeenCalledOnce();
    }));
    (0, vitest_1.it)("should propagate repository errors", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database error");
        mockCreate.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, order_repo_1.createOrder)(orderData, tx)).rejects.toThrow("Database error");
    }));
});
// ======================================================
// getOrdersByUserId
// ======================================================
(0, vitest_1.describe)("getOrdersByUserId", () => {
    (0, vitest_1.it)("should return orders belonging to the specified user", () => __awaiter(void 0, void 0, void 0, function* () {
        const orders = [createdOrder];
        mockFindMany.mockResolvedValue(orders);
        const result = yield (0, order_repo_1.getOrdersByUserId)(userId);
        (0, vitest_1.expect)(result).toEqual(orders);
        (0, vitest_1.expect)(mockFindMany).toHaveBeenCalledWith({
            where: { userId },
            orderBy: { createdAt: "desc" },
            include: {
                orderItems: true,
                orderShippingAddress: true,
            },
        });
    }));
    (0, vitest_1.it)("should return an empty array if the user has no orders", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindMany.mockResolvedValue([]);
        const result = yield (0, order_repo_1.getOrdersByUserId)(userId);
        (0, vitest_1.expect)(result).toEqual([]);
    }));
    (0, vitest_1.it)("should propagate repository errors", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindMany.mockRejectedValue(new Error("Database error"));
        yield (0, vitest_1.expect)((0, order_repo_1.getOrdersByUserId)(userId)).rejects.toThrow("Database error");
    }));
});
// ======================================================
// getOrders
// ======================================================
(0, vitest_1.describe)("getOrders", () => {
    (0, vitest_1.it)("should return all orders sorted by creation date descending", () => __awaiter(void 0, void 0, void 0, function* () {
        const orders = [createdOrder];
        mockFindMany.mockResolvedValue(orders);
        const result = yield (0, order_repo_1.getOrders)();
        (0, vitest_1.expect)(result).toEqual(orders);
        (0, vitest_1.expect)(mockFindMany).toHaveBeenCalledWith({
            orderBy: { createdAt: "desc" },
            include: {
                orderItems: true,
                orderShippingAddress: true,
            },
        });
    }));
    (0, vitest_1.it)("should return an empty array if there are no orders", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindMany.mockResolvedValue([]);
        const result = yield (0, order_repo_1.getOrders)();
        (0, vitest_1.expect)(result).toEqual([]);
    }));
    (0, vitest_1.it)("should propagate repository errors", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindMany.mockRejectedValue(new Error("Database error"));
        yield (0, vitest_1.expect)((0, order_repo_1.getOrders)()).rejects.toThrow("Database error");
    }));
});
// ======================================================
// findOrderById
// ======================================================
(0, vitest_1.describe)("findOrderById", () => {
    (0, vitest_1.it)("should return the order with its items and shipping address", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindUnique.mockResolvedValue(createdOrder);
        const result = yield (0, order_repo_1.findOrderById)(orderId);
        (0, vitest_1.expect)(result).toEqual(createdOrder);
        (0, vitest_1.expect)(mockFindUnique).toHaveBeenCalledWith({
            where: { id: orderId },
            include: {
                orderItems: true,
                orderShippingAddress: true,
            },
        });
    }));
    (0, vitest_1.it)("should return null if the order does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindUnique.mockResolvedValue(null);
        const result = yield (0, order_repo_1.findOrderById)(orderId);
        (0, vitest_1.expect)(result).toBeNull();
    }));
    (0, vitest_1.it)("should propagate repository errors", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindUnique.mockRejectedValue(new Error("Database error"));
        yield (0, vitest_1.expect)((0, order_repo_1.findOrderById)(orderId)).rejects.toThrow("Database error");
    }));
});
// ======================================================
// updateOrderStatus
// ======================================================
(0, vitest_1.describe)("updateOrderStatus", () => {
    (0, vitest_1.it)("should update the order status", () => __awaiter(void 0, void 0, void 0, function* () {
        mockUpdate.mockResolvedValue({ id: orderId });
        yield (0, order_repo_1.updateOrderStatus)(orderId, "SHIPPED");
        (0, vitest_1.expect)(mockUpdate).toHaveBeenCalledWith({
            where: { id: orderId },
            data: {
                orderStatus: "SHIPPED",
            },
        });
    }));
    (0, vitest_1.it)("should propagate repository errors", () => __awaiter(void 0, void 0, void 0, function* () {
        mockUpdate.mockRejectedValue(new Error("Database error"));
        yield (0, vitest_1.expect)((0, order_repo_1.updateOrderStatus)(orderId, "SHIPPED")).rejects.toThrow("Database error");
    }));
});
// ======================================================
// updateOrderPaymentStatus
// ======================================================
(0, vitest_1.describe)("updateOrderPaymentStatus", () => {
    (0, vitest_1.it)("should update the order payment status", () => __awaiter(void 0, void 0, void 0, function* () {
        mockUpdate.mockResolvedValue({ id: orderId });
        yield (0, order_repo_1.updateOrderPaymentStatus)(orderId, "PAID");
        (0, vitest_1.expect)(mockUpdate).toHaveBeenCalledWith({
            where: { id: orderId },
            data: {
                paymentStatus: "PAID",
            },
        });
    }));
    (0, vitest_1.it)("should propagate repository errors", () => __awaiter(void 0, void 0, void 0, function* () {
        mockUpdate.mockRejectedValue(new Error("Database error"));
        yield (0, vitest_1.expect)((0, order_repo_1.updateOrderPaymentStatus)(orderId, "PAID")).rejects.toThrow("Database error");
    }));
});
//# sourceMappingURL=Order.repo.test.js.map