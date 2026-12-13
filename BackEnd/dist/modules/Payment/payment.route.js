"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const route = express_1.default.Router();
const Wrapper_1 = __importDefault(require("../../MiddleWares/Wrapper"));
const payment_controller_1 = require("./payment.controller");
const authenticationMiddleware_1 = require("../../MiddleWares/authenticationMiddleware");
route.route("/getPaymentMethods").get(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(payment_controller_1.getPaymentMethodsC));
route.route("/getPaymenDetails/:id").get(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(payment_controller_1.getPaymentDetailsC));
exports.default = route;
//# sourceMappingURL=payment.route.js.map