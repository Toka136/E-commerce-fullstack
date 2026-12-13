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
exports.thereisDefault = exports.setAddressUnDefault = exports.setAddressDefault = exports.removeDefaultAddress = exports.deleteAddress = exports.updateAddress = exports.getAddress = exports.getAddresses = exports.addAddress = void 0;
const prisma_1 = require("../../config/prisma");
const addAddress = (address) => __awaiter(void 0, void 0, void 0, function* () {
    const newAddress = yield prisma_1.prisma.address.create({
        data: Object.assign(Object.assign({}, address.address), { userId: address.userId })
    });
    return yield newAddress;
});
exports.addAddress = addAddress;
const getAddresses = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.address.findMany({ where: { userId } });
});
exports.getAddresses = getAddresses;
const getAddress = (addressId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.address.findUnique({ where: { id: addressId } });
});
exports.getAddress = getAddress;
const updateAddress = (addressId, address) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.address.update({
        where: { id: addressId },
        data: Object.assign({}, address)
    });
});
exports.updateAddress = updateAddress;
const deleteAddress = (addressId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.address.delete({ where: { id: addressId } });
});
exports.deleteAddress = deleteAddress;
const removeDefaultAddress = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.address.updateMany({ where: { userId, isDefault: true }, data: { isDefault: false } });
});
exports.removeDefaultAddress = removeDefaultAddress;
const setAddressDefault = (addressId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.address.update({ where: { id: addressId }, data: { isDefault: true } });
});
exports.setAddressDefault = setAddressDefault;
const setAddressUnDefault = (addressId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.address.update({ where: { id: addressId }, data: { isDefault: false } });
});
exports.setAddressUnDefault = setAddressUnDefault;
const thereisDefault = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.prisma.address.findFirst({ where: { userId, isDefault: true } });
});
exports.thereisDefault = thereisDefault;
//# sourceMappingURL=Address.repo.js.map