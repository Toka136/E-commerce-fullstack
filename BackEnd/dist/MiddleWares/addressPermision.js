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
exports.addressPermision = void 0;
const errorClass_1 = __importDefault(require("../utils/errorClass"));
const responseStatus_1 = require("../utils/responseStatus");
const Address_repo_1 = require("../modules/Address/Address.repo");
const addressPermision = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
    if (!userId) {
        return next(new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED));
    }
    const addressId = Array.isArray(req.params.addressId) ? req.params.addressId[0] : req.params.addressId;
    if (!addressId) {
        return next(new errorClass_1.default("Address Id is required", 400, responseStatus_1.responseStatus.FAILED));
    }
    const address = yield (0, Address_repo_1.getAddress)(addressId);
    if (!address) {
        return next(new errorClass_1.default("Address Not Found", 404, responseStatus_1.responseStatus.FAILED));
    }
    if (address.userId.toString() !== userId.toString()) {
        return next(new errorClass_1.default("You are not authorized", 403, responseStatus_1.responseStatus.FAILED));
    }
    next();
});
exports.addressPermision = addressPermision;
//# sourceMappingURL=addressPermision.js.map