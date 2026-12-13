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
exports.deletePasswordResetToken = exports.findVerificationToken = exports.createResetPassword = void 0;
const prisma_1 = require("../../config/prisma");
const createResetPassword = (userId, tokenHash) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.resetPassword.create({
        data: { userId, tokenHash, expiresAt: new Date(Date.now() + 15 * 60 * 1000) }
    });
});
exports.createResetPassword = createResetPassword;
const findVerificationToken = (tokenHash) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.resetPassword.findUnique({
        where: { tokenHash },
    });
});
exports.findVerificationToken = findVerificationToken;
const deletePasswordResetToken = (tokenId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.resetPassword.delete({
        where: { id: tokenId },
    });
});
exports.deletePasswordResetToken = deletePasswordResetToken;
//# sourceMappingURL=resetPasswoed.repo.js.map