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
exports.verifyEmailS = exports.createEmailVerificationS = void 0;
const crypto_1 = __importDefault(require("crypto"));
const emailVerification_repo_1 = require("./emailVerification.repo");
const profile_repo_1 = require("../Profile/profile.repo");
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const createEmailVerificationS = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const verificationToken = crypto_1.default.randomBytes(32).toString('hex');
    const hash = crypto_1.default.createHash('sha256').update(verificationToken).digest('hex');
    yield (0, emailVerification_repo_1.createEmailVerification)(userId, hash);
    return verificationToken;
});
exports.createEmailVerificationS = createEmailVerificationS;
const verifyEmailS = (rawToken) => __awaiter(void 0, void 0, void 0, function* () {
    const tokenHash = crypto_1.default
        .createHash("sha256")
        .update(rawToken)
        .digest("hex");
    const verificationToken = yield (0, emailVerification_repo_1.findVerificationToken)(tokenHash);
    if (!verificationToken) {
        throw new errorClass_1.default("Invalid token", 400, responseStatus_1.responseStatus.FAILED);
    }
    if (verificationToken.expiresAt.getTime() < Date.now()) {
        throw new errorClass_1.default("Token Expired", 400, responseStatus_1.responseStatus.FAILED);
    }
    console.log("verificationToken.userId", verificationToken.userId);
    yield (0, profile_repo_1.verifyUser)(verificationToken.userId);
});
exports.verifyEmailS = verifyEmailS;
//# sourceMappingURL=emailVerification.service.js.map