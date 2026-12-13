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
exports.getPaymentDetailsC = exports.getPaymentMethodsC = void 0;
const fawaterak_service_1 = require("../../services/fawaterak/fawaterak.service");
const payment_service_1 = require("./payment.service");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const getPaymentMethodsC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield (0, fawaterak_service_1.getPaymentmethods)();
        res.status(200).json({
            status: "success",
            message: "Payment Methods Found Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.getPaymentMethodsC = getPaymentMethodsC;
const getPaymentDetailsC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        if (!userId) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        if (!id) {
            throw new errorClass_1.default("id is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        const result = yield (0, payment_service_1.getPaymentDetailsS)(userId, id);
        res.status(200).json({
            status: "success",
            message: "Payment Details Found Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.getPaymentDetailsC = getPaymentDetailsC;
//# sourceMappingURL=payment.controller.js.map