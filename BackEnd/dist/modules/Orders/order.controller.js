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
exports.cancelOrderC = exports.changeOrderStatusC = exports.getOrderC = exports.getOrdersC = exports.payOrderC = exports.createOrderC = void 0;
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const order_service_1 = require("./order.service");
const payment_service_1 = require("../Payment/payment.service");
const paymentProvider_1 = require("../Payment/paymentProvider");
const paymentValidation_1 = require("./helper/paymentValidation");
const createOrderC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const id = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id.toString();
        if (!id) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        const idempotencyKey = req.headers["idempotency-key"];
        console.log("idempotencyKey", idempotencyKey);
        if (typeof idempotencyKey !== "string" || !idempotencyKey.trim()) {
            throw new errorClass_1.default("Idempotency-Key is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        console.log("req.body", req.body);
        const order = yield (0, order_service_1.createOrderS)(id, req.body.address, req.body.paymentMethod, idempotencyKey);
        res.status(200).json({
            status: "success",
            message: "Order Created Successfully",
            data: order
        });
    }
    catch (err) {
        next(err);
    }
});
exports.createOrderC = createOrderC;
const payOrderC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    try {
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        if (!id || !userId) {
            throw new errorClass_1.default("id and userId is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        const name = (_b = req.body.provider) !== null && _b !== void 0 ? _b : "FAWATERAK";
        const provider = (_c = paymentProvider_1.providers[name]) !== null && _c !== void 0 ? _c : (0, paymentValidation_1.fail)("Unsupported payment provider", 400);
        const result = yield (0, payment_service_1.payOrderS)(provider)(id, req.body.onlinePaymentMethod, userId);
        res.status(200).json({
            status: "success",
            message: "initiate Order payment Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.payOrderC = payOrderC;
const getOrdersC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        const id = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id.toString();
        if (!id) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        if (!req.user) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        const orders = yield (0, order_service_1.getOrdersS)(id, (_b = req.user) === null || _b === void 0 ? void 0 : _b.role, req.query);
        res.status(200).json({
            status: "success",
            message: "Orders Found Successfully",
            data: orders
        });
    }
    catch (err) {
        next(err);
    }
});
exports.getOrdersC = getOrdersC;
const getOrderC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        if (!req.user) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        if (!id) {
            throw new errorClass_1.default("id is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id.toString();
        const order = yield (0, order_service_1.getOrderS)(id, userId, (_b = req.user) === null || _b === void 0 ? void 0 : _b.role);
        res.status(200).json({
            status: "success",
            message: "Orders Found Successfully",
            data: order
        });
    }
    catch (err) {
        next(err);
    }
});
exports.getOrderC = getOrderC;
const changeOrderStatusC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const orderId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const status = req.body.status;
        if (!orderId || !status) {
            throw new errorClass_1.default("id and status is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        const result = yield (0, order_service_1.changeOrderStatusS)(orderId, status);
        res.status(200).json({
            status: "success",
            message: "Order Status Changed Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.changeOrderStatusC = changeOrderStatusC;
const cancelOrderC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const orderId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        if (!orderId) {
            throw new errorClass_1.default("id is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        const result = yield (0, order_service_1.cancelOrderS)(orderId);
        res.status(200).json({
            status: "success",
            message: "Order Cancelled Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.cancelOrderC = cancelOrderC;
//# sourceMappingURL=order.controller.js.map