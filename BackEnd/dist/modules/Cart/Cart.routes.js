"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Wrapper_1 = __importDefault(require("../../MiddleWares/Wrapper"));
const Cart_controller_1 = require("./Cart.controller");
const authenticationMiddleware_1 = require("../../MiddleWares/authenticationMiddleware");
const router = express_1.default.Router();
router.route("/addProductIntoCart").post(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(Cart_controller_1.addProductInCartC));
router.route("/updateCart").post(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(Cart_controller_1.updateProductInCartC));
router.route("/getCart").get(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(Cart_controller_1.getCartC));
router.route("/removeProductFromCart").patch(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(Cart_controller_1.removeProductFromCartC));
router.route("/applyCoupon").patch(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(Cart_controller_1.addCouponToCartC));
router.route("/removeCoupon").patch(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(Cart_controller_1.removeCouponFromCartC));
exports.default = router;
//# sourceMappingURL=Cart.routes.js.map