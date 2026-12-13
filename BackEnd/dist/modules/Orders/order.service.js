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
exports.payOrderS = exports.createOrderS = exports.cancelOrderS = exports.getOrderS = exports.changeOrderStatusS = exports.getOrdersS = exports.createOrderWithoutPayS = void 0;
const client_1 = require("../../generated/prisma/client");
const fawaterak_service_1 = require("../../services/fawaterak/fawaterak.service");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const book_repo_1 = require("../Books/book.repo");
const Cart_repo_1 = require("../Cart/Cart.repo");
const Coupon_repo_1 = require("../Coupon/Coupon.repo");
const CouponUsage_repo_1 = require("../CouponUsage/CouponUsage.repo");
const checkQuantity_1 = require("./helper/checkQuantity");
const recalculateOrderCoupon_1 = require("./helper/recalculateOrderCoupon");
const order_repo_1 = require("./order.repo");
const prisma_1 = require("../../config/prisma");
const Payment_repo_1 = require("../Payment/Payment.repo");
const prepareFawaterakPayload_1 = require("./helper/prepareFawaterakPayload");
const createOrderWithoutPayS = (id, idempotencyKey, address, paymentMethod, tx) => __awaiter(void 0, void 0, void 0, function* () {
    const execute = (transaction) => __awaiter(void 0, void 0, void 0, function* () {
        var _a, _b, _c, _d, _e, _f;
        const existingOrder = yield (0, order_repo_1.findOrderByIdempotencyKey)(id, idempotencyKey, transaction);
        if (existingOrder) {
            return existingOrder;
        }
        const cart = yield (0, Cart_repo_1.getCartByUserId)(id, transaction);
        if (!cart) {
            throw new errorClass_1.default("Cart Not Found", 400, responseStatus_1.responseStatus.FAILED);
        }
        if (cart.items.length === 0) {
            throw new errorClass_1.default("Cart is empty", 400, responseStatus_1.responseStatus.FAILED);
        }
        const books = yield (0, book_repo_1.findOrderBooks)(cart.items.map((item) => item.book.id), transaction);
        let totalPrice = new client_1.Prisma.Decimal(0);
        let orderItmes = [];
        for (const item of cart.items) {
            let book = yield (0, checkQuantity_1.checkQuantity)(books, item.book.id, item.quantity, id);
            totalPrice = totalPrice.plus(book.price.mul(item.quantity));
            orderItmes.push({
                bookId: item.book.id,
                quantity: item.quantity,
                priceAtPurchase: new client_1.Prisma.Decimal(book.price),
                titleAtPurchase: book.title,
                imageAtPurchase: book.coverImage
            });
        }
        let couponResult = {};
        if (cart.couponId) {
            couponResult = yield (0, recalculateOrderCoupon_1.recalculateOrderCoupon)(id, cart.couponId, totalPrice, transaction);
            if (couponResult.couponRemoved) {
                throw new errorClass_1.default((_a = couponResult.couponMessage) !== null && _a !== void 0 ? _a : "Coupon is no longer valid", 400, responseStatus_1.responseStatus.FAILED);
            }
        }
        let shippingPrice = new client_1.Prisma.Decimal(50);
        const discountAmount = (_b = couponResult.discountAmount) !== null && _b !== void 0 ? _b : new client_1.Prisma.Decimal(0);
        const totalAfterCoupon = (_c = couponResult.totalAfterCoupon) !== null && _c !== void 0 ? _c : totalPrice.sub(discountAmount);
        const newOrder = {
            idempotencyKey: idempotencyKey,
            userId: id,
            orderItems: orderItmes,
            totalPrice: totalAfterCoupon.plus(shippingPrice),
            paymentMethod: paymentMethod,
            paymentStatus: "PENDING",
            orderStatus: "PENDING",
            orderShippingAddress: address,
            discountAmount,
            shippingCost: shippingPrice,
            subtotal: totalPrice,
            couponCode: (_e = (_d = cart.coupon) === null || _d === void 0 ? void 0 : _d.code) !== null && _e !== void 0 ? _e : null,
            couponId: (_f = cart.couponId) !== null && _f !== void 0 ? _f : null,
        };
        const createdOrder = yield (0, order_repo_1.createOrder)(newOrder, transaction);
        for (const item of cart.items) {
            const stockUpdated = yield (0, book_repo_1.updateStock)(item.book.id, item.quantity, transaction);
            if (!stockUpdated) {
                throw new errorClass_1.default("Insufficient stock", 400, responseStatus_1.responseStatus.FAILED);
            }
        }
        if (cart.couponId) {
            const cartCoupon = yield (0, Coupon_repo_1.getCouponById)(cart.couponId, transaction);
            if (!cartCoupon) {
                throw new errorClass_1.default("Coupon Not Found", 400, responseStatus_1.responseStatus.FAILED);
            }
            const couponUsed = yield (0, Coupon_repo_1.useCoupon)(cart.couponId, transaction);
            if (!couponUsed) {
                throw new errorClass_1.default("Coupon usage limit reached", 400, responseStatus_1.responseStatus.FAILED);
            }
            const usageAdded = yield (0, CouponUsage_repo_1.addCouponUsage)(cart.couponId, id, cartCoupon.maxUsesPerUser, transaction);
            if (!usageAdded) {
                throw new errorClass_1.default("Coupon usage limit reached for this user", 400, responseStatus_1.responseStatus.FAILED);
            }
        }
        yield (0, Cart_repo_1.removeCart)(id, transaction);
        return createdOrder;
    });
    try {
        if (tx) {
            return yield execute(tx);
        }
        return yield prisma_1.prisma.$transaction((transaction) => __awaiter(void 0, void 0, void 0, function* () {
            return yield execute(transaction);
        }));
    }
    catch (error) {
        if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
            error.code === "P2002") {
            const existingOrder = yield (0, order_repo_1.findOrderByIdempotencyKey)(id, idempotencyKey);
            if (existingOrder) {
                return existingOrder;
            }
        }
        throw error;
    }
});
exports.createOrderWithoutPayS = createOrderWithoutPayS;
const getOrdersS = (id, role, query) => __awaiter(void 0, void 0, void 0, function* () {
    const pageSize = query.pageSize ? parseInt(query.pageSize) : 4;
    const currentPage = query.currentPage ? parseInt(query.currentPage) : 1;
    const skip = (Math.max(currentPage, 1) - 1) * pageSize;
    if (role === "ADMIN") {
        const response = yield (0, order_repo_1.getOrders)(query.status, skip, pageSize);
        return Object.assign(Object.assign({}, response), { currentPage });
    }
    const response = yield (0, order_repo_1.getOrdersByUserId)(id, query.status, skip, pageSize);
    return Object.assign(Object.assign({}, response), { currentPage });
});
exports.getOrdersS = getOrdersS;
const changeOrderStatusS = (id, orderStatus) => __awaiter(void 0, void 0, void 0, function* () {
    const order = yield (0, order_repo_1.findOrderById)(id);
    if (!order) {
        throw new errorClass_1.default("Order Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    if (orderStatus.toLocaleUpperCase() === "DELIVERED") {
        yield (0, order_repo_1.updateOrderPaymentStatus)(id, "COMPLETED");
    }
    yield (0, order_repo_1.updateOrderStatus)(id, orderStatus.toLocaleUpperCase());
    return yield (0, order_repo_1.findOrderById)(id);
});
exports.changeOrderStatusS = changeOrderStatusS;
const getOrderS = (id, userId, role) => __awaiter(void 0, void 0, void 0, function* () {
    if (role === "ADMIN") {
        const order = yield (0, order_repo_1.findOrderById)(id);
        if (!order) {
            throw new errorClass_1.default("Order Not Found", 400, responseStatus_1.responseStatus.FAILED);
        }
        return order;
    }
    const order = yield (0, order_repo_1.findOrderById)(id);
    if (!order) {
        throw new errorClass_1.default("Order Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    if (order.userId !== userId) {
        throw new errorClass_1.default("You are not authorized to view this order", 400, responseStatus_1.responseStatus.FAILED);
    }
    const payment = yield (0, Payment_repo_1.getPaymentByOrderId)(order.id);
    return {
        order,
        payment
    };
});
exports.getOrderS = getOrderS;
const cancelOrderS = (id, tx) => __awaiter(void 0, void 0, void 0, function* () {
    const execute = (transaction) => __awaiter(void 0, void 0, void 0, function* () {
        const order = yield (0, order_repo_1.findOrderById)(id, transaction);
        if (!order) {
            throw new errorClass_1.default("Order Not Found", 400, responseStatus_1.responseStatus.FAILED);
        }
        if ((order === null || order === void 0 ? void 0 : order.orderStatus) === "CANCELLED") {
            throw new errorClass_1.default("Order is already cancelled", 400, responseStatus_1.responseStatus.FAILED);
        }
        if ((order === null || order === void 0 ? void 0 : order.orderStatus) === "DELIVERED") {
            throw new errorClass_1.default("Order is already delivered", 400, responseStatus_1.responseStatus.FAILED);
        }
        for (const item of order.orderItems) {
            if (item.bookId !== null) {
                const book = yield (0, book_repo_1.findOnlyBookById)(item.bookId, transaction);
                if (book) {
                    yield (0, book_repo_1.incrementStock)(item.bookId, item.quantity, transaction);
                }
            }
        }
        if (order.couponId) {
            yield (0, Coupon_repo_1.decrementCouponUses)(order.couponId, transaction);
            const usage = yield (0, CouponUsage_repo_1.decrementCouponUsage)(order.couponId, order.userId, transaction);
            if (usage.count === 0) {
                throw new errorClass_1.default("Coupon usage record not found", 400, responseStatus_1.responseStatus.FAILED);
            }
        }
        const result = yield (0, order_repo_1.cancelOrder)(id, transaction);
        if (result.count === 0) {
            throw new errorClass_1.default("Order cannot be cancelled", 400, responseStatus_1.responseStatus.FAILED);
        }
        return yield (0, order_repo_1.findOrderById)(id, transaction);
    });
    try {
        if (tx) {
            return yield execute(tx);
        }
        return yield prisma_1.prisma.$transaction((transaction) => __awaiter(void 0, void 0, void 0, function* () {
            return yield execute(transaction);
        }));
    }
    catch (error) {
        console.error("Create Order Error:", error);
        throw error;
    }
});
exports.cancelOrderS = cancelOrderS;
const createOrderS = (id, address, paymentMethod, idempotencyKey) => __awaiter(void 0, void 0, void 0, function* () {
    const order = yield prisma_1.prisma.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
        return yield (0, exports.createOrderWithoutPayS)(id, idempotencyKey, address, paymentMethod, tx);
    }));
    return order;
});
exports.createOrderS = createOrderS;
const payOrderS = (orderId, paymentMethodNumber, userId) => __awaiter(void 0, void 0, void 0, function* () {
    const allowedPaymentMethods = [2, 3, 4];
    console.log("paymentMethodNumber", paymentMethodNumber);
    if (!allowedPaymentMethods.includes(paymentMethodNumber)) {
        throw new errorClass_1.default("Invalid payment method", 400, responseStatus_1.responseStatus.FAILED);
    }
    const order = yield (0, order_repo_1.findOrderById)(orderId);
    if (!order) {
        throw new errorClass_1.default("Order Not Found", 404, responseStatus_1.responseStatus.FAILED);
    }
    if (order.userId !== userId) {
        throw new errorClass_1.default("You are not authorized to view this order", 403, responseStatus_1.responseStatus.FAILED);
    }
    if (order.paymentMethod !== "ONLINE") {
        throw new errorClass_1.default("Payment method is not online", 400, responseStatus_1.responseStatus.FAILED);
    }
    if (order.paymentStatus === "COMPLETED") {
        throw new errorClass_1.default("Order is already paid", 400, responseStatus_1.responseStatus.FAILED);
    }
    if (order.orderStatus === "CANCELLED") {
        throw new errorClass_1.default("Order is already cancelled", 400, responseStatus_1.responseStatus.FAILED);
    }
    if (order.orderStatus === "DELIVERED") {
        throw new errorClass_1.default("Order is already delivered", 400, responseStatus_1.responseStatus.FAILED);
    }
    yield (0, Payment_repo_1.expirePendingPayments)(order.id);
    const existingPayment = yield (0, Payment_repo_1.findActivePendingPayment)(order.id);
    if (existingPayment) {
        if (existingPayment.paymentMethod !== paymentMethodNumber) {
            throw new errorClass_1.default("You already have an active payment attempt using another payment method", 409, responseStatus_1.responseStatus.FAILED);
        }
        return existingPayment;
    }
    const payload = (0, prepareFawaterakPayload_1.prepareFawaterakPayload)(order, paymentMethodNumber);
    const result = yield (0, fawaterak_service_1.createFawaterakTransaction)(payload);
    if (result.status !== "success") {
        throw new errorClass_1.default("Failed to initiate payment", 400, responseStatus_1.responseStatus.FAILED);
    }
    const paymentData = {
        orderId: order.id,
        amount: order.totalPrice,
        provider: "FAWATERAK",
        paymentMethod: paymentMethodNumber,
        status: "PENDING",
        intentKey: result.data.intent_key,
    };
    if ("payment_data" in result.data &&
        "redirectTo" in result.data.payment_data) {
        paymentData.paymentUrl =
            result.data.payment_data.redirectTo;
    }
    if ("payment_data" in result.data &&
        "systemReference" in result.data.payment_data) {
        paymentData.systemReference = String(result.data.payment_data.systemReference);
        paymentData.isoQr = result.data.payment_data.isoQr;
    }
    const expireDate = new Date(Date.now() + result.data.expires_in * 1000);
    paymentData.expireDate = expireDate;
    console.log("Payment Data:", paymentData);
    const payment = yield (0, Payment_repo_1.createPayment)(paymentData);
    return payment;
});
exports.payOrderS = payOrderS;
//# sourceMappingURL=order.service.js.map