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
exports.createPaymentIntent = void 0;
const stripe = require("stripe")('sk_test_BQokikJOvBiI2HlWgH4olfQ2');
const createPaymentIntent = (amaount) => __awaiter(void 0, void 0, void 0, function* () {
    // Create a PaymentIntent with the order amount and currency
    const paymentIntent = yield stripe.paymentIntents.create({
        amount: amaount,
        currency: "usd",
        // In the latest version of the API, specifying the `automatic_payment_methods` parameter is optional because Stripe enables its functionality by default.
        automatic_payment_methods: {
            enabled: true,
        },
    });
    return {
        clientSecret: paymentIntent.client_secret,
    };
});
exports.createPaymentIntent = createPaymentIntent;
//# sourceMappingURL=payment.js.map