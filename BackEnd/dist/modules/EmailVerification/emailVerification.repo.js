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
exports.findVerificationToken = exports.createEmailVerification = void 0;
const prisma_1 = require("../../config/prisma");
const createEmailVerification = (userId, tokenHash) => __awaiter(void 0, void 0, void 0, function* () {
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
    return yield prisma_1.prisma.emailVerification.upsert({
        where: {
            userId: userId
        },
        update: {
            tokenHash,
            expiresAt
        },
        create: {
            userId: userId,
            tokenHash,
            expiresAt
        }
    });
});
exports.createEmailVerification = createEmailVerification;
const findVerificationToken = (tokenHash) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.emailVerification.findUnique({
        where: { tokenHash },
    });
});
exports.findVerificationToken = findVerificationToken;
//# sourceMappingURL=emailVerification.repo.js.map