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
const { mockAddAddressS, mockDeleteAddressS, mockGetAddressesS, mockGetAddressS, mockSetAddressDefaultS, mockUpdateAddressS, mockGetParam, mockGetUserId, mockSendSuccess, } = vitest_1.vi.hoisted(() => ({
    mockAddAddressS: vitest_1.vi.fn(),
    mockDeleteAddressS: vitest_1.vi.fn(),
    mockGetAddressesS: vitest_1.vi.fn(),
    mockGetAddressS: vitest_1.vi.fn(),
    mockSetAddressDefaultS: vitest_1.vi.fn(),
    mockUpdateAddressS: vitest_1.vi.fn(),
    mockGetParam: vitest_1.vi.fn(),
    mockGetUserId: vitest_1.vi.fn(),
    mockSendSuccess: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../modules/Address/Address.service", () => ({
    addAddressS: mockAddAddressS,
    deleteAddressS: mockDeleteAddressS,
    getAddressesS: mockGetAddressesS,
    getAddressS: mockGetAddressS,
    setAddressDefaultS: mockSetAddressDefaultS,
    updateAddressS: mockUpdateAddressS,
}));
vitest_1.vi.mock("../../modules/Address/utils/requestHelpers", () => ({
    getParam: mockGetParam,
    getUserId: mockGetUserId,
    sendSuccess: mockSendSuccess,
}));
const Address_controller_1 = require("../../modules/Address/Address.controller");
const userId = "user-123";
const addressId = "address-123";
const addressData = {
    city: "Cairo",
    country: "Egypt",
    addressLine1: "Main Street",
    isDefault: false,
};
const savedAddress = Object.assign(Object.assign({ id: addressId }, addressData), { userId });
const addresses = [savedAddress];
const createMocks = (body = {}) => {
    const req = {
        body,
        params: { addressId },
        user: { id: userId },
    };
    const res = {};
    return { req, res };
};
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
    mockGetUserId.mockReturnValue(userId);
    mockGetParam.mockReturnValue(addressId);
});
// =====================================
// addAddressC
// =====================================
(0, vitest_1.describe)("addAddressC", () => {
    (0, vitest_1.it)("should add address successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks(addressData);
        mockAddAddressS.mockResolvedValue(savedAddress);
        yield (0, Address_controller_1.addAddressC)(req, res);
        (0, vitest_1.expect)(mockGetUserId).toHaveBeenCalledWith(req);
        (0, vitest_1.expect)(mockAddAddressS).toHaveBeenCalledWith(addressData, userId);
        (0, vitest_1.expect)(mockSendSuccess).toHaveBeenCalledWith(res, "Address Added Successfully", savedAddress, 201);
    }));
    (0, vitest_1.it)("should throw error if getUserId fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks(addressData);
        const error = new Error("You are not logged in");
        mockGetUserId.mockImplementation(() => {
            throw error;
        });
        yield (0, vitest_1.expect)((0, Address_controller_1.addAddressC)(req, res)).rejects.toThrow(error);
        (0, vitest_1.expect)(mockAddAddressS).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockSendSuccess).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw service error", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks(addressData);
        const error = new Error("Database Error");
        mockAddAddressS.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Address_controller_1.addAddressC)(req, res)).rejects.toThrow(error);
        (0, vitest_1.expect)(mockSendSuccess).not.toHaveBeenCalled();
    }));
});
// =====================================
// getAddressesC
// =====================================
(0, vitest_1.describe)("getAddressesC", () => {
    (0, vitest_1.it)("should return all addresses successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks();
        mockGetAddressesS.mockResolvedValue(addresses);
        yield (0, Address_controller_1.getAddressesC)(req, res);
        (0, vitest_1.expect)(mockGetUserId).toHaveBeenCalledWith(req);
        (0, vitest_1.expect)(mockGetAddressesS).toHaveBeenCalledWith(userId);
        (0, vitest_1.expect)(mockSendSuccess).toHaveBeenCalledWith(res, "Addresses Found Successfully", addresses);
    }));
    (0, vitest_1.it)("should throw error if getUserId fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks();
        const error = new Error("You are not logged in");
        mockGetUserId.mockImplementation(() => {
            throw error;
        });
        yield (0, vitest_1.expect)((0, Address_controller_1.getAddressesC)(req, res)).rejects.toThrow(error);
        (0, vitest_1.expect)(mockGetAddressesS).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockSendSuccess).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw service error", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks();
        const error = new Error("Database Error");
        mockGetAddressesS.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Address_controller_1.getAddressesC)(req, res)).rejects.toThrow(error);
        (0, vitest_1.expect)(mockSendSuccess).not.toHaveBeenCalled();
    }));
});
// =====================================
// getAddressC
// =====================================
(0, vitest_1.describe)("getAddressC", () => {
    (0, vitest_1.it)("should return address successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks();
        mockGetAddressS.mockResolvedValue(savedAddress);
        yield (0, Address_controller_1.getAddressC)(req, res);
        (0, vitest_1.expect)(mockGetParam).toHaveBeenCalledWith(req, "addressId");
        (0, vitest_1.expect)(mockGetAddressS).toHaveBeenCalledWith(addressId);
        (0, vitest_1.expect)(mockSendSuccess).toHaveBeenCalledWith(res, "Address Found Successfully", savedAddress);
    }));
    (0, vitest_1.it)("should throw error if getParam fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks();
        const error = new Error("Address Id is required");
        mockGetParam.mockImplementation(() => {
            throw error;
        });
        yield (0, vitest_1.expect)((0, Address_controller_1.getAddressC)(req, res)).rejects.toThrow(error);
        (0, vitest_1.expect)(mockGetAddressS).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockSendSuccess).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw service error", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks();
        const error = new Error("Address Not Found");
        mockGetAddressS.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Address_controller_1.getAddressC)(req, res)).rejects.toThrow(error);
        (0, vitest_1.expect)(mockSendSuccess).not.toHaveBeenCalled();
    }));
});
// =====================================
// updateAddressC
// =====================================
(0, vitest_1.describe)("updateAddressC", () => {
    (0, vitest_1.it)("should update address successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks({
            city: "Alexandria",
        });
        const updatedAddress = Object.assign(Object.assign({}, savedAddress), { city: "Alexandria" });
        mockUpdateAddressS.mockResolvedValue(updatedAddress);
        yield (0, Address_controller_1.updateAddressC)(req, res);
        (0, vitest_1.expect)(mockGetParam).toHaveBeenCalledWith(req, "addressId");
        (0, vitest_1.expect)(mockUpdateAddressS).toHaveBeenCalledWith(addressId, req.body);
        (0, vitest_1.expect)(mockSendSuccess).toHaveBeenCalledWith(res, "Address Updated Successfully", updatedAddress);
    }));
    (0, vitest_1.it)("should throw error if addressId is missing", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks(addressData);
        const error = new Error("Address Id is required");
        mockGetParam.mockImplementation(() => {
            throw error;
        });
        yield (0, vitest_1.expect)((0, Address_controller_1.updateAddressC)(req, res)).rejects.toThrow(error);
        (0, vitest_1.expect)(mockUpdateAddressS).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockSendSuccess).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw service error", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks(addressData);
        const error = new Error("Update Failed");
        mockUpdateAddressS.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Address_controller_1.updateAddressC)(req, res)).rejects.toThrow(error);
        (0, vitest_1.expect)(mockSendSuccess).not.toHaveBeenCalled();
    }));
});
// =====================================
// deleteAddressC
// =====================================
(0, vitest_1.describe)("deleteAddressC", () => {
    (0, vitest_1.it)("should delete address successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks();
        mockDeleteAddressS.mockResolvedValue(savedAddress);
        yield (0, Address_controller_1.deleteAddressC)(req, res);
        (0, vitest_1.expect)(mockGetParam).toHaveBeenCalledWith(req, "addressId");
        (0, vitest_1.expect)(mockDeleteAddressS).toHaveBeenCalledWith(addressId);
        (0, vitest_1.expect)(mockSendSuccess).toHaveBeenCalledWith(res, "Address Deleted Successfully", savedAddress);
    }));
    (0, vitest_1.it)("should throw error if addressId is missing", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks();
        const error = new Error("Address Id is required");
        mockGetParam.mockImplementation(() => {
            throw error;
        });
        yield (0, vitest_1.expect)((0, Address_controller_1.deleteAddressC)(req, res)).rejects.toThrow(error);
        (0, vitest_1.expect)(mockDeleteAddressS).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockSendSuccess).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw service error", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks();
        const error = new Error("Delete Failed");
        mockDeleteAddressS.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Address_controller_1.deleteAddressC)(req, res)).rejects.toThrow(error);
        (0, vitest_1.expect)(mockSendSuccess).not.toHaveBeenCalled();
    }));
});
// =====================================
// setAddressDefaultC
// =====================================
(0, vitest_1.describe)("setAddressDefaultC", () => {
    (0, vitest_1.it)("should set address as default successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks();
        const defaultAddress = Object.assign(Object.assign({}, savedAddress), { isDefault: true });
        mockSetAddressDefaultS.mockResolvedValue(defaultAddress);
        yield (0, Address_controller_1.setAddressDefaultC)(req, res);
        (0, vitest_1.expect)(mockGetUserId).toHaveBeenCalledWith(req);
        (0, vitest_1.expect)(mockGetParam).toHaveBeenCalledWith(req, "addressId");
        (0, vitest_1.expect)(mockSetAddressDefaultS).toHaveBeenCalledWith(userId, addressId);
        (0, vitest_1.expect)(mockSendSuccess).toHaveBeenCalledWith(res, "Address Set as Default Successfully", defaultAddress);
    }));
    (0, vitest_1.it)("should throw error if getUserId fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks();
        const error = new Error("You are not logged in");
        mockGetUserId.mockImplementation(() => {
            throw error;
        });
        yield (0, vitest_1.expect)((0, Address_controller_1.setAddressDefaultC)(req, res)).rejects.toThrow(error);
        (0, vitest_1.expect)(mockSetAddressDefaultS).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockSendSuccess).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw error if getParam fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks();
        const error = new Error("Address Id is required");
        mockGetParam.mockImplementation(() => {
            throw error;
        });
        yield (0, vitest_1.expect)((0, Address_controller_1.setAddressDefaultC)(req, res)).rejects.toThrow(error);
        (0, vitest_1.expect)(mockSetAddressDefaultS).not.toHaveBeenCalled();
        (0, vitest_1.expect)(mockSendSuccess).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw service error", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks();
        const error = new Error("Set Default Failed");
        mockSetAddressDefaultS.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Address_controller_1.setAddressDefaultC)(req, res)).rejects.toThrow(error);
        (0, vitest_1.expect)(mockSendSuccess).not.toHaveBeenCalled();
    }));
});
//# sourceMappingURL=Address.controller.test.js.map