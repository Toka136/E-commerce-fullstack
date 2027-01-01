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
exports.C_authMe = exports.C_refreshToken = exports.C_logout = exports.C_login = exports.C_register = void 0;
const Auth_service_1 = require("./Auth.service");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const authCookies_1 = require("./utils/authCookies");
const requestHelpers_1 = require("../Address/utils/requestHelpers");
const C_register = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield (0, Auth_service_1.S_register)(req.body, req.file);
    (0, requestHelpers_1.sendSuccess)(res, "User Created Successfully", user, 201);
});
exports.C_register = C_register;
const C_login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield (0, Auth_service_1.S_login)(req.body);
    (0, authCookies_1.setAuthCookies)(res, user);
    (0, requestHelpers_1.sendSuccess)(res, "User Logged In Successfully", user);
});
exports.C_login = C_login;
const C_logout = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");
    (0, requestHelpers_1.sendSuccess)(res, "User Logged Out Successfully");
});
exports.C_logout = C_logout;
const C_refreshToken = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield (0, Auth_service_1.S_refreshToken)(req.cookies.refreshToken);
    (0, authCookies_1.setAuthCookies)(res, user);
    (0, requestHelpers_1.sendSuccess)(res, "token  refreshed Successfully", user);
});
exports.C_refreshToken = C_refreshToken;
const C_authMe = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    if (!req.user) {
        throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
    }
    (0, requestHelpers_1.sendSuccess)(res, "User Found Successfully", req.user);
});
exports.C_authMe = C_authMe;
//# sourceMappingURL=Auth.controller.js.map