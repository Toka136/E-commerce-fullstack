"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifySignature = void 0;
// utils/fawaterakSignature.ts
const crypto_1 = __importDefault(require("crypto"));
const getVendorKey = () => {
    const key = process.env.FAWATERAK_VENDOR_KEY;
    if (!key)
        throw new Error("FAWATERAK_VENDOR_KEY is missing");
    return key;
};
const verifySignature = (stringToSign, receivedHash) => {
    if (typeof receivedHash !== "string" || !/^[a-f0-9]{64}$/i.test(receivedHash)) {
        return false;
    }
    const generated = crypto_1.default
        .createHmac("sha256", getVendorKey())
        .update(stringToSign)
        .digest();
    return crypto_1.default.timingSafeEqual(generated, Buffer.from(receivedHash, "hex"));
};
exports.verifySignature = verifySignature;
//# sourceMappingURL=fawaterakSignature.js.map