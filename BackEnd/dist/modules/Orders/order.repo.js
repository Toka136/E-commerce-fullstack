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
exports.getPendingRevenue = exports.getPrevMRevenue = exports.getCurrentMRevenue = exports.getRevenue = exports.updateOrderPaymentStatus = exports.cancelOrder = exports.updateOrderStatus = exports.findOrderById = exports.getOrders = exports.getOrdersCountByUserId = exports.getOrdersByUserId = exports.findOrderByIdempotencyKey = exports.createOrder = void 0;
const prisma_1 = require("../../config/prisma");
const MAX_PAGE_SIZE = 50;
const createOrder = (order_1, ...args_1) => __awaiter(void 0, [order_1, ...args_1], void 0, function* (order, tx = prisma_1.prisma) {
    var _a;
    return yield tx.order.create({
        data: {
            userId: order.userId,
            subtotal: order.subtotal,
            discountAmount: order.discountAmount,
            shippingCost: order.shippingCost,
            totalPrice: order.totalPrice,
            couponCode: (_a = order.couponCode) !== null && _a !== void 0 ? _a : null,
            couponId: order.couponId,
            paymentMethod: order.paymentMethod,
            paymentStatus: order.paymentStatus,
            orderStatus: order.orderStatus,
            idempotencyKey: order.idempotencyKey,
            orderItems: {
                create: order.orderItems,
            },
            orderShippingAddress: {
                create: order.orderShippingAddress,
            },
        },
        include: {
            orderItems: true,
            orderShippingAddress: true,
            user: true,
        },
    });
});
exports.createOrder = createOrder;
const findOrderByIdempotencyKey = (idempotencyKey_1, userId_1, ...args_1) => __awaiter(void 0, [idempotencyKey_1, userId_1, ...args_1], void 0, function* (idempotencyKey, userId, tx = prisma_1.prisma) {
    return yield tx.order.findUnique({ where: { userId_idempotencyKey: { userId, idempotencyKey } }, include: { orderItems: true, orderShippingAddress: true, user: true } });
});
exports.findOrderByIdempotencyKey = findOrderByIdempotencyKey;
const getOrdersByUserId = (userId_1, status_1, ...args_1) => __awaiter(void 0, [userId_1, status_1, ...args_1], void 0, function* (userId, status, skip = 0, pageSize = 10) {
    const take = Math.min(Math.max(pageSize, 1), MAX_PAGE_SIZE);
    const where = status ? { orderStatus: status, userId } : { userId };
    const [orders, totalCount] = yield prisma_1.prisma.$transaction([
        prisma_1.prisma.order.findMany({
            where,
            orderBy: { createdAt: "desc" },
            include: {
                orderItems: true,
                orderShippingAddress: true
            },
            skip,
            take,
        }),
        prisma_1.prisma.order.count({ where }),
    ]);
    return {
        orders,
        totalCount,
        totalPages: Math.ceil(totalCount / take),
    };
});
exports.getOrdersByUserId = getOrdersByUserId;
const getOrdersCountByUserId = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const orders = yield prisma_1.prisma.order.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        include: {
            orderItems: true,
            orderShippingAddress: true
        }
    });
    return orders.length;
});
exports.getOrdersCountByUserId = getOrdersCountByUserId;
const getOrders = (status_1, ...args_1) => __awaiter(void 0, [status_1, ...args_1], void 0, function* (status, skip = 0, pageSize = 10) {
    const take = Math.min(Math.max(pageSize, 1), MAX_PAGE_SIZE);
    const where = status ? { orderStatus: status } : {};
    console.log("where", where);
    console.log("take", take);
    console.log("skip", skip);
    const [orders, totalCount] = yield prisma_1.prisma.$transaction([
        prisma_1.prisma.order.findMany({
            where,
            orderBy: [{ createdAt: "desc" }, { id: "desc" }],
            include: {
                orderItems: true,
                orderShippingAddress: true,
            },
            skip,
            take,
        }),
        prisma_1.prisma.order.count({ where }),
    ]);
    return {
        orders,
        totalCount,
        totalPages: Math.ceil(totalCount / take),
    };
});
exports.getOrders = getOrders;
const findOrderById = (id_1, ...args_1) => __awaiter(void 0, [id_1, ...args_1], void 0, function* (id, tx = prisma_1.prisma) {
    return yield tx.order.findUnique({ where: { id }, include: { orderItems: true, orderShippingAddress: true, user: true } });
});
exports.findOrderById = findOrderById;
const updateOrderStatus = (id_1, orderStatus_1, ...args_1) => __awaiter(void 0, [id_1, orderStatus_1, ...args_1], void 0, function* (id, orderStatus, tx = prisma_1.prisma) {
    return yield tx.order.update({ where: { id }, data: { orderStatus: orderStatus } });
});
exports.updateOrderStatus = updateOrderStatus;
const cancelOrder = (id_1, ...args_1) => __awaiter(void 0, [id_1, ...args_1], void 0, function* (id, tx = prisma_1.prisma) {
    return yield tx.order.updateMany({
        where: {
            id,
            orderStatus: {
                notIn: ["DELIVERED", "CANCELLED"],
            },
        },
        data: {
            orderStatus: "CANCELLED",
        },
    });
});
exports.cancelOrder = cancelOrder;
const updateOrderPaymentStatus = (id_1, paymentStatus_1, ...args_1) => __awaiter(void 0, [id_1, paymentStatus_1, ...args_1], void 0, function* (id, paymentStatus, tx = prisma_1.prisma) {
    return yield tx.order.update({ where: { id }, data: { paymentStatus: paymentStatus } });
});
exports.updateOrderPaymentStatus = updateOrderPaymentStatus;
const getRevenue = () => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const result = yield prisma_1.prisma.order.aggregate({
        where: {
            paymentStatus: "COMPLETED",
        },
        _sum: {
            totalPrice: true,
        },
    });
    return (_a = result._sum.totalPrice) !== null && _a !== void 0 ? _a : 0;
});
exports.getRevenue = getRevenue;
const getCurrentMRevenue = (startOfCurrentMonth) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const result = yield prisma_1.prisma.order.aggregate({
        where: {
            paymentStatus: "COMPLETED",
            createdAt: { gte: startOfCurrentMonth }
        },
        _sum: {
            totalPrice: true,
        },
    });
    return (_a = result._sum.totalPrice) !== null && _a !== void 0 ? _a : 0;
});
exports.getCurrentMRevenue = getCurrentMRevenue;
const getPrevMRevenue = (startOfPreviousMonth, endOfPreviousMonth) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const result = yield prisma_1.prisma.order.aggregate({
        where: {
            paymentStatus: "COMPLETED",
            createdAt: { gte: startOfPreviousMonth, lt: endOfPreviousMonth }
        },
        _sum: {
            totalPrice: true,
        },
    });
    return (_a = result._sum.totalPrice) !== null && _a !== void 0 ? _a : 0;
});
exports.getPrevMRevenue = getPrevMRevenue;
const getPendingRevenue = () => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const result = yield prisma_1.prisma.order.aggregate({
        where: {
            paymentStatus: "PENDING",
            orderStatus: { in: ["PENDING", "PROCESSING"] },
        },
        _sum: {
            totalPrice: true,
        },
    });
    return (_a = result._sum.totalPrice) !== null && _a !== void 0 ? _a : 0;
});
exports.getPendingRevenue = getPendingRevenue;
//# sourceMappingURL=order.repo.js.map