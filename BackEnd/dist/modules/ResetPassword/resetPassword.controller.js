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
exports.resetPasswordC = exports.sendResetPasswordLinkC = void 0;
const resetPassword_service_1 = require("./resetPassword.service");
const sendResetPasswordLinkC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const email = req.body.email;
        yield (0, resetPassword_service_1.sendResetPasswordLinkS)(email);
        res.status(200).json({
            status: "success",
            message: "Reset Password Link Sent Successfully"
        });
    }
    catch (err) {
        next(err);
    }
});
exports.sendResetPasswordLinkC = sendResetPasswordLinkC;
const resetPasswordC = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const token = req.body.token;
        const password = req.body.password;
        yield (0, resetPassword_service_1.resetPasswordS)(token, password);
        res.status(200).json({
            status: "success",
            message: "Password Reset Successfully"
        });
    }
    catch (err) {
        next(err);
    }
});
exports.resetPasswordC = resetPasswordC;
//# sourceMappingURL=resetPassword.controller.js.map