"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyFailedWebhook = exports.verifyPaidWebhook = void 0;
const fawaterakSignature_1 = require("./fawaterakSignature");
const verifyPaidWebhook = (data) => (0, fawaterakSignature_1.verifySignature)(`InvoiceId=${data.invoice_id}&InvoiceKey=${data.invoice_key}&PaymentMethod=${data.payment_method}`, data.hashKey);
exports.verifyPaidWebhook = verifyPaidWebhook;
const verifyFailedWebhook = (data) => (0, fawaterakSignature_1.verifySignature)(`TransactionId=${data.transaction_id}&TransactionKey=${data.transaction_key}&PaymentMethod=${data.payment_method}`, data.hashKey);
exports.verifyFailedWebhook = verifyFailedWebhook;
//# sourceMappingURL=fawaterakHashes.js.map