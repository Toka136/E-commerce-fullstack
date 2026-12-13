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
const C_register = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield (0, Auth_service_1.S_register)(req.body, req.file);
        res.status(201).json({
            status: "success",
            message: "User Created Successfully",
            data: user
        });
    }
    catch (err) {
        next(err);
    }
});
exports.C_register = C_register;
const C_login = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log("req.body", req.body);
        const user = yield (0, Auth_service_1.S_login)(req.body);
        res.cookie("accessToken", user.accessToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        res.cookie("refreshToken", user.refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        res.status(200).json({
            status: "success",
            message: "User Logged In Successfully",
            data: user
        });
    }
    catch (err) {
        next(err);
    }
});
exports.C_login = C_login;
const C_logout = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        res.clearCookie("accessToken");
        res.clearCookie("refreshToken");
        res.status(200).json({
            status: "success",
            message: "User Logged Out Successfully"
        });
    }
    catch (err) {
        next(err);
    }
});
exports.C_logout = C_logout;
const C_refreshToken = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield (0, Auth_service_1.S_refreshToken)(req.cookies.refreshToken);
        res.cookie("accessToken", user.accessToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 1 * 24 * 60 * 60 * 1000
        });
        res.cookie("refreshToken", user.refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: "none",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        res.status(200).json({
            status: "success",
            message: "User Logged In Successfully",
            data: user
        });
    }
    catch (err) {
        next(err);
    }
});
exports.C_refreshToken = C_refreshToken;
const C_authMe = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        if (!req.user) {
            throw new errorClass_1.default("You are not logged in", 401, responseStatus_1.responseStatus.FAILED);
        }
        res.status(200).json({
            status: "success",
            message: "User Found Successfully",
            data: req.user
        });
    }
    catch (err) {
        next(err);
    }
});
exports.C_authMe = C_authMe;
//# sourceMappingURL=Auth.controller.js.map