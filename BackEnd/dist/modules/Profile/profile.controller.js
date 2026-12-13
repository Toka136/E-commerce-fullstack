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
exports.updateProfileC = exports.getUserProfileC = void 0;
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const profile_service_1 = require("./profile.service");
const getUserProfileC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
    if (!userId) {
        throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
    }
    const user = yield (0, profile_service_1.getUserProfileS)(userId);
    console.log("user", user);
    res.status(200).json({
        status: "success",
        message: "User Found Successfully",
        data: user
    });
});
exports.getUserProfileC = getUserProfileC;
const updateProfileC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const userInfo = req.user;
    if (!userInfo) {
        throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
    }
    const newData = req.body;
    const result = yield (0, profile_service_1.updateUserProfileS)(userInfo.id.toString(), newData, req.file);
    res.status(200).json({
        status: "success",
        message: "User Updated Successfully",
        data: result
    });
});
exports.updateProfileC = updateProfileC;
//# sourceMappingURL=profile.controller.js.map