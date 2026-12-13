"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Wrapper_1 = __importDefault(require("../../MiddleWares/Wrapper"));
const express_1 = __importDefault(require("express"));
const order_controller_1 = require("./order.controller");
const adminPermision_1 = require("../../MiddleWares/adminPermision");
const Validation_1 = require("../../MiddleWares/Validation");
const orders_Validation_1 = require("./orders.Validation");
const authenticationMiddleware_1 = require("../../MiddleWares/authenticationMiddleware");
const router = express_1.default.Router();
router.route("/createOrder").post(authenticationMiddleware_1.authenticationMiddleware, (0, Validation_1.validationSchema)(orders_Validation_1.orderCreationSchema), (0, Wrapper_1.default)(order_controller_1.createOrderC));
router.route("/payOrder/:id").post(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(order_controller_1.payOrderC));
router.route("/getOrders").get(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(order_controller_1.getOrdersC));
router.route("/getOrder/:id").get(authenticationMiddleware_1.authenticationMiddleware, (0, Wrapper_1.default)(order_controller_1.getOrderC));
router.route("/changeOrderStatus/:id").patch(adminPermision_1.adminPermision, (0, Validation_1.validationSchema)(orders_Validation_1.orderStatusSchema), (0, Wrapper_1.default)(order_controller_1.changeOrderStatusC));
router.route("/cancelOrder/:id").patch(adminPermision_1.adminPermision, (0, Wrapper_1.default)(order_controller_1.cancelOrderC));
exports.default = router;
//# sourceMappingURL=order.routes.js.map