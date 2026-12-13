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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeCouponFromCartC = exports.addCouponToCartC = exports.removeProductFromCartC = exports.getCartC = exports.updateProductInCartC = exports.addProductInCartC = void 0;
const Cart_service_1 = require("./Cart.service");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const addProductInCartC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        if (!userId) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        console.log('req.body)', req.body);
        const result = yield (0, Cart_service_1.addProductInCart_S)({ bookId: req.body.bookId, userId, quantity: (_b = req.body.quantity) !== null && _b !== void 0 ? _b : 1 });
        res.status(200).json({
            status: "success",
            message: "Product Added Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.addProductInCartC = addProductInCartC;
const updateProductInCartC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        if (!userId) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        const result = yield (0, Cart_service_1.updateCart_S)({ bookId: req.body.bookId, userId, quantity: (_b = req.body.quantity) !== null && _b !== void 0 ? _b : 1 });
        res.status(200).json({
            status: "success",
            message: "Product Updated Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.updateProductInCartC = updateProductInCartC;
const getCartC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        if (!userId) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        const result = yield (0, Cart_service_1.getCartS)(userId);
        res.status(200).json({
            status: "success",
            message: "Cart Found Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.getCartC = getCartC;
const removeProductFromCartC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        if (!userId) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        const result = yield (0, Cart_service_1.removeProductFromCartS)({ bookId: req.body.bookId, userId });
        res.status(200).json({
            status: "success",
            message: "Product Deletd Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.removeProductFromCartC = removeProductFromCartC;
const addCouponToCartC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        if (!userId) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        const couponCode = req.body.couponCode;
        const result = yield (0, Cart_service_1.addCouponToCartS)({ userId, couponCode });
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
exports.addCouponToCartC = addCouponToCartC;
const removeCouponFromCartC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        if (!userId) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        const result = yield (0, Cart_service_1.removeCouponFromCartS)(userId);
        res.status(200).json({
            status: "success",
            message: "Coupon Removed Successfully",
            data: result
        });
    }
    catch (err) {
        next(err);
    }
});
exports.removeCouponFromCartC = removeCouponFromCartC;
Cart_service_1.removeCouponFromCartS;
//# sourceMappingURL=Cart.controller.js.map