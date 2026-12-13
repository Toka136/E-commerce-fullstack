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
exports.getPaymentDetailsS = void 0;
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
//# sourceMappingURL=payment.service.js.map