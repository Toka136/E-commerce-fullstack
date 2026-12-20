"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.prepareFawaterakPayload = void 0;
const DateFromate_1 = require("../../../services/fawaterak/utils/DateFromate");
const errorClass_1 = __importDefault(require("../../../utils/errorClass"));
const responseStatus_1 = require("../../../utils/responseStatus");
const prepareFawaterakPayload = (order, paymentMethodId) => {
    const user = order.user;
    const address = order.orderShippingAddress;
    const expireDate = new Date(Date.now() + 15 * 60 * 1000);
    const due_date = (0, DateFromate_1.formatCairoDate)(expireDate);
    // console.log(" successUrl"," process.env.FAWATERAK_SUCCESS_URL!.trim()")
    // console.log(" failUrl"," process.env.FAWATERAK_FAIL_URL!.trim()")
    // console.log(" pendingUrl"," process.env.FAWATERAK_PENDING_URL!.trim()")
    // console.log(" backUrl"," process.env.FAWATERAK_BACK_URL!.trim()")
    if (!address) {
        throw new errorClass_1.default("Shipping Address Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    const nameParts = user.userName.trim().split(/\s+/);
    const firstName = nameParts[0] || user.userName;
    const lastName = nameParts.slice(1).join(" ") || "-";
    const phone = address.mobile || user.phoneNumber;
    if (!phone) {
        throw new errorClass_1.default("Customer Phone Is Required", 400, responseStatus_1.responseStatus.FAILED);
    }
    const customerAddress = [
        address.addressLine1,
        address.addressLine2,
        address.city,
        address.state,
        address.country,
        address.postalCode,
    ]
        .filter(Boolean)
        .join(", ");
    return {
        returnedData: {
            payment_method_id: paymentMethodId,
            cartTotal: Number(order.subtotal.plus(order.shippingCost).toFixed(2)),
            currency: "EGP",
            customer: {
                first_name: firstName,
                last_name: lastName,
                email: user.email,
                phone,
                address: customerAddress,
                customer_number: user.id,
                customer_unique_id: user.id,
            },
            cartItems: [
                ...order.orderItems.map((item) => ({
                    name: item.titleAtPurchase,
                    price: Number(item.priceAtPurchase.toFixed(2)),
                    quantity: item.quantity,
                })),
                {
                    name: "Shipping",
                    price: Number(order.shippingCost.toFixed(2)),
                    quantity: 1,
                },
            ],
            pay_load: {
                order_id: order.id,
                customer_reference: user.id,
                shipping: Number(order.shippingCost.toFixed(2)),
            },
            redirectionUrls: {
                successUrl: process.env.FAWATERAK_SUCCESS_URL.trim(),
                failUrl: process.env.FAWATERAK_FAIL_URL.trim(),
                pendingUrl: process.env.FAWATERAK_PENDING_URL.trim(),
                backUrl: process.env.FAWATERAK_BACK_URL.trim(),
                webhookUrl: process.env.FAWATERAK_WEBHOOK_URL.trim(),
            },
            discountData: {
                type: "literal",
                value: Number(order.discountAmount.toFixed(2)),
            },
            lang: "en",
            due_date: due_date
        },
        expireDate
    };
};
exports.prepareFawaterakPayload = prepareFawaterakPayload;
//# sourceMappingURL=prepareFawaterakPayload.js.map