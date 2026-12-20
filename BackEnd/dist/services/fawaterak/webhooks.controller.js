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
exports.fawaterakFailedWebhookController = exports.fawaterakPaidWebhookController = void 0;
const fawaterakHashes_1 = require("./utils/fawaterakHashes");
const webHooksService_1 = require("./webHooksService");
const fawaterakPaidWebhookController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = req.body;
        const isValid = (0, fawaterakHashes_1.verifyPaidWebhook)(data);
        if (!isValid) {
            return res.status(401).json({
                message: "Invalid webhook signature",
            });
        }
        if (data.status !== "paid" ||
            data.invoice_status !== "paid") {
            return res.status(200).json({
                received: true,
            });
        }
        const payload = JSON.parse(data.pay_load);
        yield (0, webHooksService_1.paidWebHookS)(payload.order_id, data.transaction_key, Number(data.paidAmount), payload.transaction_id);
        return res.status(200).json({
            received: true,
        });
    }
    catch (error) {
        console.error("Webhook Error:", error);
        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
});
exports.fawaterakPaidWebhookController = fawaterakPaidWebhookController;
const fawaterakFailedWebhookController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = req.body;
        console.log("Failed Webhook Body:", req.body);
        const isValid = (0, fawaterakHashes_1.verifyFailedWebhook)(data);
        if (!isValid) {
            console.log("not valid");
            return res.status(401).json({
                message: "Invalid webhook signature",
            });
        }
        if (data.invoice_status !== "not_paid") {
            console.log("not match");
            return res.status(200).json({
                received: true,
            });
        }
        const payload = JSON.parse(data.pay_load);
        yield (0, webHooksService_1.failedWebHookS)(payload.order_id, data.transaction_key, Number(data.amount), payload.transaction_id);
        return res.status(200).json({
            received: true,
        });
    }
    catch (error) {
        console.error("Webhook Error:", error);
        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
});
exports.fawaterakFailedWebhookController = fawaterakFailedWebhookController;
//# sourceMappingURL=webhooks.controller.js.map