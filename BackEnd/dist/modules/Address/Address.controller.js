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
exports.setAddressDefaultC = exports.deleteAddressC = exports.updateAddressC = exports.getAddressC = exports.getAddressesC = exports.addAddressC = void 0;
const Address_service_1 = require("./Address.service");
const requestHelpers_1 = require("./utils/requestHelpers");
const addAddressC = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const newAddress = yield (0, Address_service_1.addAddressS)(req.body, (0, requestHelpers_1.getUserId)(req));
    (0, requestHelpers_1.sendSuccess)(res, "Address Added Successfully", newAddress, 201);
});
exports.addAddressC = addAddressC;
const getAddressesC = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    (0, requestHelpers_1.sendSuccess)(res, "Addresses Found Successfully", yield (0, Address_service_1.getAddressesS)((0, requestHelpers_1.getUserId)(req)));
});
exports.getAddressesC = getAddressesC;
const getAddressC = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const address = yield (0, Address_service_1.getAddressS)((0, requestHelpers_1.getParam)(req, "addressId"));
    (0, requestHelpers_1.sendSuccess)(res, "Address Found Successfully", address);
});
exports.getAddressC = getAddressC;
const updateAddressC = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const address = req.body;
    const newAddress = yield (0, Address_service_1.updateAddressS)((0, requestHelpers_1.getParam)(req, "addressId"), address);
    (0, requestHelpers_1.sendSuccess)(res, "Address Updated Successfully", newAddress);
});
exports.updateAddressC = updateAddressC;
const deleteAddressC = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const deleted = yield (0, Address_service_1.deleteAddressS)((0, requestHelpers_1.getParam)(req, "addressId"));
    (0, requestHelpers_1.sendSuccess)(res, "Address Deleted Successfully", deleted);
});
exports.deleteAddressC = deleteAddressC;
const setAddressDefaultC = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const newAddress = yield (0, Address_service_1.setAddressDefaultS)((0, requestHelpers_1.getUserId)(req), (0, requestHelpers_1.getParam)(req, "addressId"));
    (0, requestHelpers_1.sendSuccess)(res, "Address Set as Default Successfully", newAddress);
});
exports.setAddressDefaultC = setAddressDefaultC;
//# sourceMappingURL=Address.controller.js.map