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
exports.createFawaterakTransaction = exports.getPaymentmethods = exports.getFawaterakAccessToken = void 0;
exports.payWFawaterak = payWFawaterak;
const axios_1 = __importDefault(require("axios"));
const redis_1 = __importDefault(require("../../config/redis"));
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const prepareFawaterakPayload_1 = require("../../modules/Orders/helper/prepareFawaterakPayload");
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
function payWFawaterak(order, paymentMethodNumber) {
    return __awaiter(this, void 0, void 0, function* () {
        const allowedPaymentMethods = [2, 3, 4];
        console.log("paymentMethodNumber", paymentMethodNumber);
        if (!allowedPaymentMethods.includes(paymentMethodNumber)) {
            throw new errorClass_1.default("Invalid payment method", 400, responseStatus_1.responseStatus.FAILED);
        }
        const payload = (0, prepareFawaterakPayload_1.prepareFawaterakPayload)(order, paymentMethodNumber);
        const result = yield (0, exports.createFawaterakTransaction)(payload.returnedData);
        if (result.status !== "success") {
            throw new errorClass_1.default("Failed to initiate payment", 400, responseStatus_1.responseStatus.FAILED);
        }
        const expireDate = payload.expireDate;
        const returendData = {
            intentKey: result.data.intent_key,
            expireDate
        };
        if ("payment_data" in result.data) {
            const paymentData = result.data.payment_data;
            if ("redirectTo" in paymentData) {
                returendData.paymentUrl = paymentData.redirectTo;
            }
            if ("systemReference" in paymentData) {
                returendData.systemReference = String(paymentData.systemReference);
            }
            if ("isoQr" in paymentData) {
                returendData.isoQr = paymentData.isoQr;
            }
            if ("referenceNumber" in paymentData) {
                returendData.referenceNumber = String(paymentData.referenceNumber);
            }
        }
        console.log("result", result);
        return returendData;
    });
}
//# sourceMappingURL=fawaterak.service.js.map