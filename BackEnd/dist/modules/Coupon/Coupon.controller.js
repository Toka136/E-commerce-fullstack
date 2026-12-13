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
exports.activateCouponC = exports.deactivateCouponC = exports.deleteCouponC = exports.getCouponsC = exports.getCouponC = exports.editCouponC = exports.addCouponC = void 0;
const Coupon_service_1 = require("./Coupon.service");
const addCouponC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield (0, Coupon_service_1.addCouponS)(req.body);
        res.status(200).json({
            status: "success",
            message: "Coupon Added Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.addCouponC = addCouponC;
const editCouponC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const couponId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        if (!couponId) {
            throw new Error("Coupon Id is required");
        }
        const result = yield (0, Coupon_service_1.editCouponS)(couponId, req.body);
        res.status(200).json({
            status: "success",
            message: "Coupon Updated Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.editCouponC = editCouponC;
const getCouponC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const couponCode = Array.isArray(req.params.code) ? req.params.code[0] : req.params.code;
        if (!couponCode) {
            throw new Error("Coupon Code is required");
        }
        const result = yield (0, Coupon_service_1.getCouponS)(couponCode);
        res.status(200).json({
            status: "success",
            message: "Coupon Founded Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.getCouponC = getCouponC;
const getCouponsC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield (0, Coupon_service_1.getCouponsS)(req.query);
        res.status(200).json({
            status: "success",
            message: "Coupon Founded Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.getCouponsC = getCouponsC;
const deleteCouponC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const couponId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        if (!couponId) {
            throw new Error("Coupon Id is required");
        }
        const result = yield (0, Coupon_service_1.deleteCouponS)(couponId);
        res.status(200).json({
            status: "success",
            message: "Coupon Deleted Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.deleteCouponC = deleteCouponC;
const deactivateCouponC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const couponId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        if (!couponId) {
            throw new Error("Coupon Id is required");
        }
        const result = yield (0, Coupon_service_1.deactivateCouponS)(couponId);
        res.status(200).json({
            status: "success",
            message: "Coupon Deactivated Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.deactivateCouponC = deactivateCouponC;
const activateCouponC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const couponId = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        if (!couponId) {
            throw new Error("Coupon Id is required");
        }
        const result = yield (0, Coupon_service_1.activateCouponS)(couponId);
        res.status(200).json({
            status: "success",
            message: "Coupon Activated Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.activateCouponC = activateCouponC;
//# sourceMappingURL=Coupon.controller.js.map