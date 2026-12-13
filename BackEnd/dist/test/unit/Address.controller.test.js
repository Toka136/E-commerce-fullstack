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
const vitest_1 = require("vitest");
// 1. Mock service functions
const { mockAddAddressS, mockDeleteAddressS, mockGetAddressesS, mockGetAddressS, mockSetAddressDefaultS, mockUpdateAddressS, } = vitest_1.vi.hoisted(() => ({
    mockAddAddressS: vitest_1.vi.fn(),
    mockDeleteAddressS: vitest_1.vi.fn(),
    mockGetAddressesS: vitest_1.vi.fn(),
    mockGetAddressS: vitest_1.vi.fn(),
    mockSetAddressDefaultS: vitest_1.vi.fn(),
    mockUpdateAddressS: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../modules/Address/Address.service", () => ({
    addAddressS: mockAddAddressS,
    deleteAddressS: mockDeleteAddressS,
    getAddressesS: mockGetAddressesS,
    getAddressS: mockGetAddressS,
    setAddressDefaultS: mockSetAddressDefaultS,
    updateAddressS: mockUpdateAddressS,
}));
const Address_controller_1 = require("../../modules/Address/Address.controller");
// Test data
const userId = "user-123";
const addressId = "address-123";
const addressData = {
    street: "Main Street",
    city: "Cairo",
    country: "Egypt",
    isDefault: false,
};
const savedAddress = Object.assign(Object.assign({ id: addressId }, addressData), { userId });
const addresses = [savedAddress];
// Create request and response mocks
const createMocks = (user = { id: userId }, body = {}, params = {}) => {
    const req = {
        user,
        body,
        params,
    };
    const res = {
        status: vitest_1.vi.fn().mockReturnThis(),
        json: vitest_1.vi.fn().mockReturnThis(),
    };
    const next = vitest_1.vi.fn();
    return { req, res, next };
};
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
});
// =====================================
// addAddressC
// =====================================
(0, vitest_1.describe)("addAddressC", () => {
    (0, vitest_1.it)("should add address successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        mockAddAddressS.mockResolvedValue(savedAddress);
        const { req, res, next } = createMocks({ id: userId }, addressData);
        yield (0, Address_controller_1.addAddressC)(req, res, next);
        (0, vitest_1.expect)(mockAddAddressS).toHaveBeenCalledWith(addressData, userId);
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Address Added Successfully",
            data: savedAddress,
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass an error to next if user is not logged in", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks(null, addressData);
        yield (0, Address_controller_1.addAddressC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            message: "You are not logged in",
        }));
        (0, vitest_1.expect)(mockAddAddressS).not.toHaveBeenCalled();
        (0, vitest_1.expect)(res.status).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass service error to next", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockAddAddressS.mockRejectedValue(error);
        const { req, res, next } = createMocks({ id: userId }, addressData);
        yield (0, Address_controller_1.addAddressC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
    }));
});
// =====================================
// getAddressesC
// =====================================
(0, vitest_1.describe)("getAddressesC", () => {
    (0, vitest_1.it)("should return all user addresses successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetAddressesS.mockResolvedValue(addresses);
        const { req, res, next } = createMocks();
        yield (0, Address_controller_1.getAddressesC)(req, res, next);
        (0, vitest_1.expect)(mockGetAddressesS).toHaveBeenCalledWith(userId);
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Address Found Successfully",
            data: addresses,
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass an error to next if user is not logged in", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks(null);
        yield (0, Address_controller_1.getAddressesC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            message: "You are not logged in",
        }));
        (0, vitest_1.expect)(mockGetAddressesS).not.toHaveBeenCalled();
        (0, vitest_1.expect)(res.status).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass service error to next", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockGetAddressesS.mockRejectedValue(error);
        const { req, res, next } = createMocks();
        yield (0, Address_controller_1.getAddressesC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
    }));
});
// =====================================
// getAddressC
// =====================================
(0, vitest_1.describe)("getAddressC", () => {
    (0, vitest_1.it)("should return address successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetAddressS.mockResolvedValue(savedAddress);
        const { req, res, next } = createMocks({ id: userId }, { addressId });
        yield (0, Address_controller_1.getAddressC)(req, res, next);
        (0, vitest_1.expect)(mockGetAddressS).toHaveBeenCalledWith(userId, addressId);
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Address Found Successfully",
            data: savedAddress,
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass an error to next if user is not logged in", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks(null, { addressId });
        yield (0, Address_controller_1.getAddressC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            message: "You are not logged in",
        }));
        (0, vitest_1.expect)(mockGetAddressS).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass an error to next if addressId is missing", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks({ id: userId }, {});
        yield (0, Address_controller_1.getAddressC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            message: "Address Id is required",
        }));
        (0, vitest_1.expect)(mockGetAddressS).not.toHaveBeenCalled();
        (0, vitest_1.expect)(res.status).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass service error to next", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Address Not Found");
        mockGetAddressS.mockRejectedValue(error);
        const { req, res, next } = createMocks({ id: userId }, { addressId });
        yield (0, Address_controller_1.getAddressC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
    }));
});
// =====================================
// updateAddressC
// =====================================
(0, vitest_1.describe)("updateAddressC", () => {
    (0, vitest_1.it)("should update address successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const updatedAddress = Object.assign(Object.assign({}, savedAddress), { city: "Alexandria" });
        const updatedData = {
            city: "Alexandria",
        };
        mockUpdateAddressS.mockResolvedValue(updatedAddress);
        const { req, res, next } = createMocks({ id: userId }, updatedData, { addressId });
        yield (0, Address_controller_1.updateAddressC)(req, res, next);
        (0, vitest_1.expect)(mockUpdateAddressS).toHaveBeenCalledWith(addressId, updatedData);
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Address Updated Successfully",
            data: updatedAddress,
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass an error to next if addressId is missing", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks({ id: userId }, addressData, {});
        yield (0, Address_controller_1.updateAddressC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            message: "Address Id is required",
        }));
        (0, vitest_1.expect)(mockUpdateAddressS).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass service error to next", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Update Failed");
        mockUpdateAddressS.mockRejectedValue(error);
        const { req, res, next } = createMocks({ id: userId }, addressData, { addressId });
        yield (0, Address_controller_1.updateAddressC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
    }));
});
// =====================================
// deleteAddressC
// =====================================
(0, vitest_1.describe)("deleteAddressC", () => {
    (0, vitest_1.it)("should delete address successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        mockDeleteAddressS.mockResolvedValue(savedAddress);
        const { req, res, next } = createMocks({ id: userId }, {}, { addressId });
        yield (0, Address_controller_1.deleteAddressC)(req, res, next);
        (0, vitest_1.expect)(mockDeleteAddressS).toHaveBeenCalledWith(addressId);
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Address Deleted Successfully",
            data: savedAddress,
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass an error to next if addressId is missing", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks();
        yield (0, Address_controller_1.deleteAddressC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            message: "Address Id is required",
        }));
        (0, vitest_1.expect)(mockDeleteAddressS).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass service error to next", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Delete Failed");
        mockDeleteAddressS.mockRejectedValue(error);
        const { req, res, next } = createMocks({ id: userId }, {}, { addressId });
        yield (0, Address_controller_1.deleteAddressC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
    }));
});
// =====================================
// setAddressDefaultC
// =====================================
(0, vitest_1.describe)("setAddressDefaultC", () => {
    (0, vitest_1.it)("should set address as default successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const defaultAddress = Object.assign(Object.assign({}, savedAddress), { isDefault: true });
        mockSetAddressDefaultS.mockResolvedValue(defaultAddress);
        const { req, res, next } = createMocks({ id: userId }, {}, { addressId });
        yield (0, Address_controller_1.setAddressDefaultC)(req, res, next);
        (0, vitest_1.expect)(mockSetAddressDefaultS).toHaveBeenCalledWith(userId, addressId);
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Address Set as Default Successfully",
            data: defaultAddress,
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass an error to next if user is not logged in", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks(null, {}, { addressId });
        yield (0, Address_controller_1.setAddressDefaultC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            message: "You are not logged in",
        }));
        (0, vitest_1.expect)(mockSetAddressDefaultS).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass an error to next if addressId is missing", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res, next } = createMocks();
        yield (0, Address_controller_1.setAddressDefaultC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(vitest_1.expect.objectContaining({
            message: "Address Id is required",
        }));
        (0, vitest_1.expect)(mockSetAddressDefaultS).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass service error to next", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Set Default Failed");
        mockSetAddressDefaultS.mockRejectedValue(error);
        const { req, res, next } = createMocks({ id: userId }, {}, { addressId });
        yield (0, Address_controller_1.setAddressDefaultC)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
    }));
});
//# sourceMappingURL=Address.controller.test.js.map