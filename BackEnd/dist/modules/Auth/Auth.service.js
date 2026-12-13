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
exports.S_refreshToken = exports.S_login = exports.S_register = void 0;
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const responseStatus_1 = require("../../utils/responseStatus");
const tokenCreation_1 = require("../../utils/tokenCreation");
const Auth_repo_1 = require("./Auth.repo");
const bcrypt_1 = __importDefault(require("bcrypt"));
const uploadToCloudinary_1 = require("../../utils/uploadToCloudinary");
const cloudinaryconfig_1 = __importDefault(require("../../config/cloudinaryconfig"));
const emailVerification_service_1 = require("../EmailVerification/emailVerification.service");
const sendEmail_1 = require("../../utils/sendEmail");
const S_register = (user, file) => __awaiter(void 0, void 0, void 0, function* () {
    const checkUserE = yield (0, Auth_repo_1.findUser)(user.email);
    if (checkUserE) {
        throw new errorClass_1.default("User Already Exists", 400, responseStatus_1.responseStatus.FAILED);
    }
    const salt = yield bcrypt_1.default.genSalt(10);
    const newPass = yield bcrypt_1.default.hash(user.password, salt);
    user.password = newPass;
    let uploadedImage;
    try {
        if (file) {
            uploadedImage = yield (0, uploadToCloudinary_1.uploadToCloudinary)(file.buffer, "users");
            user.image = uploadedImage.secure_url;
            user.imagePublicId = uploadedImage.publicid;
        }
    }
    catch (error) {
        if (uploadedImage === null || uploadedImage === void 0 ? void 0 : uploadedImage.publicid) {
            yield cloudinaryconfig_1.default.uploader.destroy(uploadedImage.publicid);
        }
        throw error;
    }
    const newUser = yield (0, Auth_repo_1.R_register)(user);
    const rawToken = yield (0, emailVerification_service_1.createEmailVerificationS)(newUser.id);
    const verificationUrl = `${process.env.FRONTEND_URL}verify-email?token=${rawToken}`;
    const emailTemp = `<p>Please click the link below to verify your email address:</p>
  <a href="${verificationUrl}">${verificationUrl}</a>`;
    yield (0, sendEmail_1.SendEmailS)(user.email, "Verify Your Email", emailTemp);
    return {
        newUser,
    };
});
exports.S_register = S_register;
const S_login = (user) => __awaiter(void 0, void 0, void 0, function* () {
    const existUser = yield (0, Auth_repo_1.findUser)(user.email);
    if (!existUser) {
        throw new errorClass_1.default("Invalid Credentials", 400, responseStatus_1.responseStatus.FAILED);
    }
    if (existUser.verified === false) {
        throw new errorClass_1.default("Email Not Verified", 400, responseStatus_1.responseStatus.FAILED);
    }
    const checkPass = yield bcrypt_1.default.compare(user.password, existUser.password);
    if (!checkPass) {
        throw new errorClass_1.default("Invalid Credentials", 400, responseStatus_1.responseStatus.FAILED);
    }
    const accessToken = (0, tokenCreation_1.TokenCreation)({ id: existUser.id, email: existUser.email, role: existUser.role }, "60m");
    const refreshToken = (0, tokenCreation_1.TokenCreation)({ id: existUser.id, email: existUser.email, role: existUser.role }, "7d");
    const returnedUser = { newUser: existUser, accessToken, refreshToken };
    return returnedUser;
});
exports.S_login = S_login;
const S_refreshToken = (token) => __awaiter(void 0, void 0, void 0, function* () {
    if (!token) {
        throw new errorClass_1.default("Refresh Token Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    const decode = yield jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET_KEY);
    if (typeof decode !== "object" || !decode) {
        throw new errorClass_1.default("Invalid Token", 400, responseStatus_1.responseStatus.FAILED);
    }
    const user = yield (0, Auth_repo_1.findUser)(decode.email);
    if (!user) {
        throw new errorClass_1.default("User Not Found", 400, responseStatus_1.responseStatus.FAILED);
    }
    const accessToken = (0, tokenCreation_1.TokenCreation)({ id: user.id, email: user.email, role: user.role }, "60m");
    const refreshToken = (0, tokenCreation_1.TokenCreation)({ id: user.id, email: user.email, role: user.role }, "7d");
    const returnedUser = { newUser: user, accessToken, refreshToken };
    return returnedUser;
});
exports.S_refreshToken = S_refreshToken;
//# sourceMappingURL=Auth.service.js.map