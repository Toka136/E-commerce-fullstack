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
exports.getPaymentByOrderId = exports.getPaymentById = exports.expirePendingPayments = exports.deletePayment = exports.expirePayment = exports.findActivePendingPayment = exports.changePaymentStatus = exports.getPaymentByIntentKey = exports.createPayment = void 0;
const prisma_1 = require("../../config/prisma");
const createPayment = (payment) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.payment.create({
        data: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({ orderId: payment.orderId, amount: payment.amount, paymentMethod: payment.paymentMethod }, (payment.intentKey !== undefined && {
            intentKey: payment.intentKey,
        })), (payment.paymentUrl !== undefined && {
            paymentUrl: payment.paymentUrl,
        })), (payment.referenceNumber !== undefined && {
            referenceNumber: payment.referenceNumber,
        })), (payment.systemReference !== undefined && {
            systemReference: payment.systemReference,
        })), (payment.isoQr !== undefined && {
            isoQr: payment.isoQr,
        })), (payment.expireDate !== undefined && {
            expireDate: payment.expireDate,
        })),
    });
});
exports.createPayment = createPayment;
const getPaymentByIntentKey = (intentKey, tx) => __awaiter(void 0, void 0, void 0, function* () {
    return yield tx.payment.findUnique({ where: { intentKey } });
});
exports.getPaymentByIntentKey = getPaymentByIntentKey;
const changePaymentStatus = (intentKey_1, paymentStatus_1, ...args_1) => __awaiter(void 0, [intentKey_1, paymentStatus_1, ...args_1], void 0, function* (intentKey, paymentStatus, tx = prisma_1.prisma, transactionId) {
    return yield tx.payment.update({
        where: { intentKey },
        data: {
            status: paymentStatus,
            transaction_id: transactionId !== null && transactionId !== void 0 ? transactionId : 0
        },
    });
});
exports.changePaymentStatus = changePaymentStatus;
const findActivePendingPayment = (orderId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.payment.findFirst({
        where: {
            orderId,
            status: "PENDING",
            expireDate: {
                gt: new Date(),
            },
        },
        orderBy: {
            createdAt: "desc",
        },
    });
});
exports.findActivePendingPayment = findActivePendingPayment;
const expirePayment = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.payment.update({ where: { id }, data: { expireDate: new Date(), status: "EXPIRED" } });
});
exports.expirePayment = expirePayment;
const deletePayment = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.payment.delete({ where: { id } });
});
exports.deletePayment = deletePayment;
const expirePendingPayments = (orderId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.payment.updateMany({
        where: {
            orderId,
            status: "PENDING",
            expireDate: {
                lte: new Date(),
            },
        },
        data: {
            status: "EXPIRED",
        },
    });
});
exports.expirePendingPayments = expirePendingPayments;
const getPaymentById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.payment.findUnique({ where: { id }, include: { order: { select: { id: true, userId: true } } } });
});
exports.getPaymentById = getPaymentById;
const getPaymentByOrderId = (orderId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.payment.findFirst({
        where: {
            orderId,
            status: "PENDING",
            expireDate: { gt: new Date() },
        },
        select: {
            id: true,
            expireDate: true,
        },
        orderBy: {
            createdAt: "desc",
        },
    });
});
exports.getPaymentByOrderId = getPaymentByOrderId;
//# sourceMappingURL=Payment.repo.js.map