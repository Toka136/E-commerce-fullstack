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
exports.resetPasswordS = exports.sendResetPasswordLinkS = exports.createResetPasswordToken = void 0;
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const sendEmail_1 = require("../../utils/sendEmail");
const Auth_repo_1 = require("../Auth/Auth.repo");
const profile_repo_1 = require("../Profile/profile.repo");
const resetPasswoed_repo_1 = require("./resetPasswoed.repo");
const crypto_1 = __importDefault(require("crypto"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const createResetPasswordToken = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const verificationToken = crypto_1.default.randomBytes(32).toString('hex');
    const hash = crypto_1.default.createHash('sha256').update(verificationToken).digest('hex');
    yield (0, resetPasswoed_repo_1.createResetPassword)(userId, hash);
    return verificationToken;
});
exports.createResetPasswordToken = createResetPasswordToken;
const sendResetPasswordLinkS = (email) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield (0, Auth_repo_1.findUser)(email);
    if (!user) {
        throw new errorClass_1.default("User Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    const token = yield (0, exports.createResetPasswordToken)(user.id);
    const verificationUrl = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;
    const emailTemp = `<p>Please click the link below to reset your password:</p>
  <a href="${verificationUrl}">${verificationUrl}</a>`;
    yield (0, sendEmail_1.SendEmailS)(email, "Reset Password", emailTemp);
    return token;
});
exports.sendResetPasswordLinkS = sendResetPasswordLinkS;
const resetPasswordS = (rawToken, newPassword) => __awaiter(void 0, void 0, void 0, function* () {
    const tokenHash = crypto_1.default
        .createHash("sha256")
        .update(rawToken)
        .digest("hex");
    const verificationToken = yield (0, resetPasswoed_repo_1.findVerificationToken)(tokenHash);
    if (!verificationToken) {
        throw new errorClass_1.default("Invalid token", 400, responseStatus_1.responseStatus.FAILED);
    }
    if (verificationToken.expiresAt.getTime() < Date.now()) {
        throw new errorClass_1.default("Token Expired", 400, responseStatus_1.responseStatus.FAILED);
    }
    const salt = yield bcrypt_1.default.genSalt(10);
    const newPass = yield bcrypt_1.default.hash(newPassword, salt);
    yield (0, profile_repo_1.updatePassword)(verificationToken.userId.toString(), newPass);
    yield (0, resetPasswoed_repo_1.deletePasswordResetToken)(verificationToken.id);
});
exports.resetPasswordS = resetPasswordS;
//# sourceMappingURL=resetPassword.service.js.map