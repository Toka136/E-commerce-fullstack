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
exports.deleteAddressS = exports.setAddressUnDefaultS = exports.setAddressDefaultS = exports.updateAddressS = exports.getAddressS = exports.getAddressesS = exports.addAddressS = void 0;
const errorClass_1 = __importDefault(require("../../utils/errorClass"));
const responseStatus_1 = require("../../utils/responseStatus");
const Address_repo_1 = require("./Address.repo");
const addAddressS = (address, userId) => __awaiter(void 0, void 0, void 0, function* () {
    const defaultAddress = yield (0, Address_repo_1.thereisDefault)(userId);
    if (!defaultAddress) {
        address.isDefault = true;
    }
    else {
        address.isDefault = false;
    }
    const newAddress = yield (0, Address_repo_1.addAddress)({ address, userId });
    return newAddress;
});
exports.addAddressS = addAddressS;
const getAddressesS = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const address = yield (0, Address_repo_1.getAddresses)(userId);
    return address;
});
exports.getAddressesS = getAddressesS;
const getAddressS = (userId, addressId) => __awaiter(void 0, void 0, void 0, function* () {
    const address = yield (0, Address_repo_1.getAddress)(addressId);
    if (address && address.userId.toString() !== userId) {
        throw new errorClass_1.default("You are not authorized", 403, responseStatus_1.responseStatus.FAILED);
    }
    return address;
});
exports.getAddressS = getAddressS;
const updateAddressS = (addressId, address) => __awaiter(void 0, void 0, void 0, function* () {
    const updatedAddress = yield (0, Address_repo_1.updateAddress)(addressId, Object.assign(Object.assign({}, address), { updatedAt: new Date() }));
    return updatedAddress;
});
exports.updateAddressS = updateAddressS;
const setAddressDefaultS = (userId, addressId) => __awaiter(void 0, void 0, void 0, function* () {
    yield (0, Address_repo_1.removeDefaultAddress)(userId);
    return yield (0, Address_repo_1.setAddressDefault)(addressId);
});
exports.setAddressDefaultS = setAddressDefaultS;
const setAddressUnDefaultS = (addressId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield (0, Address_repo_1.setAddressUnDefault)(addressId);
});
exports.setAddressUnDefaultS = setAddressUnDefaultS;
const deleteAddressS = (addressId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield (0, Address_repo_1.deleteAddress)(addressId);
});
exports.deleteAddressS = deleteAddressS;
//# sourceMappingURL=Address.service.js.map