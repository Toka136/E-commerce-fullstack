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
exports.payOrderS = exports.getPaymentDetailsS = void 0;
const client_1 = require("../../generated/prisma/client");
const fawaterak_service_1 = require("../../services/fawaterak/fawaterak.service");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const order_repo_1 = require("../Orders/order.repo");
const Payment_repo_1 = require("./Payment.repo");
const getPaymentDetailsS = (userId, paymentId) => __awaiter(void 0, void 0, void 0, function* () {
    const payment = yield (0, Payment_repo_1.getPaymentById)(paymentId);
    if (!payment) {
        throw new errorClass_1.default("Payment not found", 404, responseStatus_1.responseStatus.FAILED);
    }
    const order = yield (0, order_repo_1.findOrderById)(payment.orderId);
    if (!order) {
        throw new errorClass_1.default("Order not found", 404, responseStatus_1.responseStatus.FAILED);
    }
    if (order.userId !== userId) {
        throw new errorClass_1.default("You are not authorized to access this payment", 403, responseStatus_1.responseStatus.FAILED);
    }
    return payment;
});
exports.getPaymentDetailsS = getPaymentDetailsS;
const payOrderS = (orderId, paymentMethodNumber, userId, provider) => __awaiter(void 0, void 0, void 0, function* () {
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
    const selectedProvider = provider !== null && provider !== void 0 ? provider : "FAWATERAK";
    if (selectedProvider !== "FAWATERAK") {
        throw new errorClass_1.default("Unsupported payment provider", 400, responseStatus_1.responseStatus.FAILED);
    }
    yield (0, Payment_repo_1.expirePendingPayments)(order.id);
    const existingPayment = yield (0, Payment_repo_1.findActivePendingPayment)(order.id);
    if (existingPayment) {
        const sameMethod = existingPayment.paymentMethod === paymentMethodNumber;
        const sameProvider = existingPayment.provider === selectedProvider;
        if (sameMethod && sameProvider) {
            return existingPayment;
        }
        throw new errorClass_1.default("You already have an active payment attempt. Please wait until it expires before trying another payment method.", 409, responseStatus_1.responseStatus.FAILED);
    }
    const result = yield (0, fawaterak_service_1.payWFawaterak)(order, paymentMethodNumber);
    const paymentData = Object.assign({ orderId: order.id, amount: order.totalPrice, provider: selectedProvider, paymentMethod: paymentMethodNumber, status: "PENDING" }, result);
    try {
        return yield (0, Payment_repo_1.createPayment)(paymentData);
    }
    catch (e) {
        if (e instanceof client_1.Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
            const existing = yield (0, Payment_repo_1.findActivePendingPayment)(order.id);
            if (existing)
                return existing;
        }
        throw e;
    }
});
exports.payOrderS = payOrderS;
//# sourceMappingURL=payment.service.js.map