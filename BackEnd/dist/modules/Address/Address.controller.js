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
exports.setAddressDefaultC = exports.deleteAddressC = exports.updateAddressC = exports.getAddressC = exports.getAddressesC = exports.addAddressC = void 0;
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const Address_service_1 = require("./Address.service");
const addAddressC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        if (!userId) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        const address = req.body;
        const newAddress = yield (0, Address_service_1.addAddressS)(address, userId);
        res.status(200).json({
            status: "success",
            message: "Address Added Successfully",
            data: newAddress
        });
    }
    catch (err) {
        next(err);
    }
});
exports.addAddressC = addAddressC;
const getAddressesC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        if (!userId) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        const address = yield (0, Address_service_1.getAddressesS)(userId);
        res.status(200).json({
            status: "success",
            message: "Address Found Successfully",
            data: address
        });
    }
    catch (err) {
        next(err);
    }
});
exports.getAddressesC = getAddressesC;
const getAddressC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        if (!userId) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        const addressId = req.body.addressId;
        if (!addressId) {
            throw new errorClass_1.default("Address Id is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        const address = yield (0, Address_service_1.getAddressS)(userId, addressId);
        res.status(200).json({
            status: "success",
            message: "Address Found Successfully",
            data: address
        });
    }
    catch (err) {
        next(err);
    }
});
exports.getAddressC = getAddressC;
const updateAddressC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const address = req.body;
        const addressId = Array.isArray(req.params.addressId) ? req.params.addressId[0] : req.params.addressId;
        if (!addressId) {
            throw new errorClass_1.default("Address Id is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        const newAddress = yield (0, Address_service_1.updateAddressS)(addressId, address);
        res.status(200).json({
            status: "success",
            message: "Address Updated Successfully",
            data: newAddress
        });
    }
    catch (err) {
        next(err);
    }
});
exports.updateAddressC = updateAddressC;
const deleteAddressC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const addressId = Array.isArray(req.params.addressId) ? req.params.addressId[0] : req.params.addressId;
        if (!addressId) {
            throw new errorClass_1.default("Address Id is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        const newAddress = yield (0, Address_service_1.deleteAddressS)(addressId);
        res.status(200).json({
            status: "success",
            message: "Address Deleted Successfully",
            data: newAddress
        });
    }
    catch (err) {
        next(err);
    }
});
exports.deleteAddressC = deleteAddressC;
const setAddressDefaultC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        if (!userId) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        const addressId = Array.isArray(req.params.addressId) ? req.params.addressId[0] : req.params.addressId;
        if (!addressId) {
            throw new errorClass_1.default("Address Id is required", 400, responseStatus_1.responseStatus.FAILED);
        }
        const newAddress = yield (0, Address_service_1.setAddressDefaultS)(userId, addressId);
        res.status(200).json({
            status: "success",
            message: "Address Set as Default Successfully",
            data: newAddress
        });
    }
    catch (err) {
        next(err);
    }
});
exports.setAddressDefaultC = setAddressDefaultC;
//# sourceMappingURL=Address.controller.js.map