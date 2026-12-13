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
exports.failedWebHookS = exports.paidWebHookS = exports.createFawaterakTransaction = exports.getPaymentmethods = exports.getFawaterakAccessToken = void 0;
const axios_1 = __importDefault(require("axios"));
const redis_1 = __importDefault(require("../../config/redis"));
const order_repo_1 = require("../../modules/Orders/order.repo");
const Payment_repo_1 = require("../../modules/Payment/Payment.repo");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const prisma_1 = require("../../config/prisma");
const TOKEN_CACHE_KEY = "fawaterak:access_token";
const getFawaterakAccessToken = () => __awaiter(void 0, void 0, void 0, function* () {
    // 1. Check Redis first
    const cachedToken = yield redis_1.default.get(TOKEN_CACHE_KEY);
    if (cachedToken) {
        return cachedToken;
    }
    // 2. Request new token
    const response = yield axios_1.default.post(process.env.FAWATERAK_TOKEN_URL, {
        grant_type: "client_credentials",
        client_id: process.env.FAWATERAK_CLIENT_ID,
        client_secret: process.env.FAWATERAK_CLIENT_SECRET,
    }, {
        headers: {
            "Content-Type": "application/json",
        },
    });
    console.log("expires_in:", response.data.expires_in);
    const { access_token, expires_in } = response.data;
    // 3. Cache token in Redis
    // Keep a 60-second safety margin before expiration
    const ttl = Math.max(expires_in - 60, 1);
    yield redis_1.default.set(TOKEN_CACHE_KEY, access_token, {
        ex: ttl,
    });
    return access_token;
});
exports.getFawaterakAccessToken = getFawaterakAccessToken;
const getPaymentmethods = () => __awaiter(void 0, void 0, void 0, function* () {
    const token = yield (0, exports.getFawaterakAccessToken)();
    const response = yield axios_1.default.get(`${process.env.FAWATERAK_BASE_URL}getTrPaymentmethods`, {
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });
    return response.data;
});
exports.getPaymentmethods = getPaymentmethods;
const createFawaterakTransaction = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        const token = yield (0, exports.getFawaterakAccessToken)();
        console.log("Redirect URLs:", JSON.stringify(payload.redirectionUrls, null, 2));
        const response = yield axios_1.default.post(`${process.env.FAWATERAK_BASE_URL}createTransaction`, payload, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
        });
        return response.data;
    }
    catch (error) {
        if (axios_1.default.isAxiosError(error)) {
            console.error("Fawaterak Error Status:", (_a = error.response) === null || _a === void 0 ? void 0 : _a.status);
            console.error("Fawaterak Error Response:", JSON.stringify((_b = error.response) === null || _b === void 0 ? void 0 : _b.data, null, 2));
        }
        throw error;
    }
});
exports.createFawaterakTransaction = createFawaterakTransaction;
const paidWebHookS = (orderId, transactionKey, orderAmount) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.$transaction((transaction) => __awaiter(void 0, void 0, void 0, function* () {
        console.log("orderIdFawaterak", orderId);
        // 1. Find Order
        const order = yield (0, order_repo_1.findOrderById)(orderId, transaction);
        if (!order) {
            throw new errorClass_1.default("Order Not Found", 404, responseStatus_1.responseStatus.FAILED);
        }
        // 2. Find Payment
        const payment = yield (0, Payment_repo_1.getPaymentByIntentKey)(transactionKey, transaction);
        if (!payment || payment.orderId !== orderId) {
            throw new errorClass_1.default("Payment Not Found", 404, responseStatus_1.responseStatus.FAILED);
        }
        // 3. Idempotency Check
        if (payment.status === "COMPLETED") {
            return order;
        }
        if (order.paymentStatus === "COMPLETED") {
            return order;
        }
        // 4. Validate Amount
        const expectedAmount = Math.round(Number(order.totalPrice) * 100);
        const receivedAmount = Math.round(orderAmount * 100);
        const paymentAmount = Math.round(Number(payment.amount) * 100);
        if (expectedAmount !== receivedAmount ||
            paymentAmount !== receivedAmount) {
            throw new errorClass_1.default("Order Amount Not Matched", 400, responseStatus_1.responseStatus.FAILED);
        }
        // 5. Update Order & Payment
        yield (0, order_repo_1.updateOrderPaymentStatus)(order.id, "COMPLETED", transaction);
        yield (0, order_repo_1.updateOrderStatus)(order.id, "PROCESSING", transaction);
        yield (0, Payment_repo_1.changePaymentStatus)(payment.intentKey, "COMPLETED", transaction);
        return order;
    }));
});
exports.paidWebHookS = paidWebHookS;
const failedWebHookS = (orderId, transactionKey, orderAmount) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.$transaction((transaction) => __awaiter(void 0, void 0, void 0, function* () {
        console.log("orderIdFawaterak", orderId);
        // 1. Find Order
        const order = yield (0, order_repo_1.findOrderById)(orderId, transaction);
        if (!order) {
            throw new errorClass_1.default("Order Not Found", 404, responseStatus_1.responseStatus.FAILED);
        }
        // 2. Find Payment
        const payment = yield (0, Payment_repo_1.getPaymentByIntentKey)(transactionKey, transaction);
        if (!payment || payment.orderId !== orderId) {
            throw new errorClass_1.default("Payment Not Found", 404, responseStatus_1.responseStatus.FAILED);
        }
        // 3. Idempotency Check
        if (payment.status === "COMPLETED") {
            return order;
        }
        if (order.paymentStatus === "COMPLETED") {
            return order;
        }
        // 4. Validate Amount
        const expectedAmount = Math.round(Number(order.totalPrice) * 100);
        const receivedAmount = Math.round(orderAmount * 100);
        const paymentAmount = Math.round(Number(payment.amount) * 100);
        if (expectedAmount !== receivedAmount ||
            paymentAmount !== receivedAmount) {
            throw new errorClass_1.default("Order Amount Not Matched", 400, responseStatus_1.responseStatus.FAILED);
        }
        // 5. Update Order & Payment
        yield (0, order_repo_1.updateOrderPaymentStatus)(order.id, "FAILED", transaction);
        yield (0, order_repo_1.updateOrderStatus)(order.id, "PENDING", transaction);
        yield (0, Payment_repo_1.changePaymentStatus)(payment.intentKey, "FAILED", transaction);
        return order;
    }));
});
exports.failedWebHookS = failedWebHookS;
//# sourceMappingURL=fawaterak.service.js.map