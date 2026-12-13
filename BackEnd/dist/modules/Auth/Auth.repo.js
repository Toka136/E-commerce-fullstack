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
exports.findUser = exports.R_register = void 0;
const prisma_1 = require("../../config/prisma");
const R_register = (newUser) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.user.create({
        data: Object.assign(Object.assign(Object.assign({ userName: newUser.userName, email: newUser.email, password: newUser.password }, (newUser.phoneNumber !== undefined && {
            phoneNumber: newUser.phoneNumber,
        })), (newUser.image !== undefined && {
            image: newUser.image,
        })), (newUser.imagePublicId !== undefined && {
            imagePublicId: newUser.imagePublicId,
        })),
    });
});
exports.R_register = R_register;
const findUser = (email) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.user.findUnique({
        where: { email },
    });
});
exports.findUser = findUser;
//# sourceMappingURL=Auth.repo.js.map