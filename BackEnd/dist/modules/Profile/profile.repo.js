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
exports.findUser = exports.updatePassword = exports.verifyUser = exports.updateUserProfile = exports.getUserProfile = void 0;
const prisma_1 = require("../../config/prisma");
const getUserProfile = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.user.findUnique({
        where: { id: userId }
    });
});
exports.getUserProfile = getUserProfile;
const updateUserProfile = (userId, updateData) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.user.update({
        where: { id: userId },
        data: updateData
    });
});
exports.updateUserProfile = updateUserProfile;
const verifyUser = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.user.update({
        where: { id: userId },
        data: { verified: true }
    });
});
exports.verifyUser = verifyUser;
const updatePassword = (userId, password) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.user.update({
        where: { id: userId },
        data: { password }
    });
});
exports.updatePassword = updatePassword;
const findUser = (email) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.user.findUnique({
        where: { email }
    });
});
exports.findUser = findUser;
//# sourceMappingURL=profile.repo.js.map