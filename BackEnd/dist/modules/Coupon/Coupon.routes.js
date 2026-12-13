"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const adminPermision_1 = require("../../MiddleWares/adminPermision");
const Wrapper_1 = __importDefault(require("../../MiddleWares/Wrapper"));
const Coupon_controller_1 = require("./Coupon.controller");
const Validation_1 = require("../../MiddleWares/Validation");
const Coupon_validation_1 = require("./Coupon.validation");
const router = express_1.default.Router();
router.route("/addCoupon").post(adminPermision_1.adminPermision, (0, Validation_1.validationSchema)(Coupon_validation_1.addCouponSchema), (0, Wrapper_1.default)(Coupon_controller_1.addCouponC));
router.route("/editCoupon/:id").patch(adminPermision_1.adminPermision, (0, Validation_1.validationSchema)(Coupon_validation_1.editCouponSchema), (0, Wrapper_1.default)(Coupon_controller_1.editCouponC));
router.route("/getCoupon/:code").get(adminPermision_1.adminPermision, (0, Wrapper_1.default)(Coupon_controller_1.getCouponC));
router.route("/deleteCoupon/:id").delete(adminPermision_1.adminPermision, (0, Wrapper_1.default)(Coupon_controller_1.deleteCouponC));
router.route("/deactivateCoupon/:id").patch(adminPermision_1.adminPermision, (0, Wrapper_1.default)(Coupon_controller_1.deactivateCouponC));
router.route("/activateCoupon/:id").patch(adminPermision_1.adminPermision, (0, Wrapper_1.default)(Coupon_controller_1.activateCouponC));
router.route("/getCoupons").get(adminPermision_1.adminPermision, (0, Wrapper_1.default)(Coupon_controller_1.getCouponsC));
exports.default = router;
//# sourceMappingURL=Coupon.routes.js.map