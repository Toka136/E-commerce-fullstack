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
// ==================== Mocks ====================
const { mockAddAddress, mockDeleteAddress, mockGetAddress, mockGetAddresses, mockMakeDefault, mockSetAddressUnDefault, mockThereisDefault, mockUpdateAddress, } = vitest_1.vi.hoisted(() => ({
    mockAddAddress: vitest_1.vi.fn(),
    mockDeleteAddress: vitest_1.vi.fn(),
    mockGetAddress: vitest_1.vi.fn(),
    mockGetAddresses: vitest_1.vi.fn(),
    mockMakeDefault: vitest_1.vi.fn(),
    mockSetAddressUnDefault: vitest_1.vi.fn(),
    mockThereisDefault: vitest_1.vi.fn(),
    mockUpdateAddress: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../modules/Address/Address.repo", () => ({
    addAddress: mockAddAddress,
    deleteAddress: mockDeleteAddress,
    getAddress: mockGetAddress,
    getAddresses: mockGetAddresses,
    makeDefault: mockMakeDefault,
    setAddressUnDefault: mockSetAddressUnDefault,
    thereisDefault: mockThereisDefault,
    updateAddress: mockUpdateAddress,
}));
const Address_service_1 = require("../../modules/Address/Address.service");
// ==================== Test Data ====================
const userId = "user-123";
const addressId = "address-123";
const addressData = {
    title: "Home",
    addressLine1: "123 Main St",
    addressLine2: "Apt 4B",
    state: "Giza",
    postalCode: "12345",
    mobile: "1234567890",
    city: "Cairo",
    country: "Egypt",
    isDefault: false,
};
const savedAddress = Object.assign(Object.assign({ id: addressId }, addressData), { userId });
const addresses = [savedAddress];
const mockError = new Error("Database Error");
// ==================== Reset Mocks ====================
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
});
// =====================================
// addAddressS
// =====================================
(0, vitest_1.describe)("addAddressS", () => {
    (0, vitest_1.it)("should add address as default if user has no default address", () => __awaiter(void 0, void 0, void 0, function* () {
        mockThereisDefault.mockResolvedValue(null);
        mockAddAddress.mockResolvedValue(Object.assign(Object.assign({}, savedAddress), { isDefault: true }));
        const result = yield (0, Address_service_1.addAddressS)(Object.assign({}, addressData), userId);
        (0, vitest_1.expect)(mockThereisDefault).toHaveBeenCalledWith(userId);
        (0, vitest_1.expect)(mockAddAddress).toHaveBeenCalledWith({
            address: vitest_1.expect.objectContaining({
                isDefault: true,
            }),
            userId,
        });
        (0, vitest_1.expect)(mockAddAddress).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(result).toEqual(Object.assign(Object.assign({}, savedAddress), { isDefault: true }));
    }));
    (0, vitest_1.it)("should add address as non-default if user already has a default address", () => __awaiter(void 0, void 0, void 0, function* () {
        mockThereisDefault.mockResolvedValue(savedAddress);
        mockAddAddress.mockResolvedValue(Object.assign(Object.assign({}, savedAddress), { isDefault: false }));
        const result = yield (0, Address_service_1.addAddressS)(Object.assign({}, addressData), userId);
        (0, vitest_1.expect)(mockThereisDefault).toHaveBeenCalledWith(userId);
        (0, vitest_1.expect)(mockAddAddress).toHaveBeenCalledWith({
            address: vitest_1.expect.objectContaining({
                isDefault: false,
            }),
            userId,
        });
        (0, vitest_1.expect)(result).toEqual(Object.assign(Object.assign({}, savedAddress), { isDefault: false }));
    }));
    (0, vitest_1.it)("should throw an error if thereisDefault fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockThereisDefault.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_service_1.addAddressS)(Object.assign({}, addressData), userId)).rejects.toThrow(mockError);
        (0, vitest_1.expect)(mockThereisDefault).toHaveBeenCalledWith(userId);
        (0, vitest_1.expect)(mockAddAddress).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should throw an error if adding address fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockThereisDefault.mockResolvedValue(null);
        mockAddAddress.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_service_1.addAddressS)(Object.assign({}, addressData), userId)).rejects.toThrow(mockError);
        (0, vitest_1.expect)(mockThereisDefault).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(mockAddAddress).toHaveBeenCalledOnce();
    }));
});
// =====================================
// getAddressesS
// =====================================
(0, vitest_1.describe)("getAddressesS", () => {
    (0, vitest_1.it)("should return all addresses of the user", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetAddresses.mockResolvedValue(addresses);
        const result = yield (0, Address_service_1.getAddressesS)(userId);
        (0, vitest_1.expect)(mockGetAddresses).toHaveBeenCalledWith(userId);
        (0, vitest_1.expect)(mockGetAddresses).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(result).toEqual(addresses);
    }));
    (0, vitest_1.it)("should return empty array if user has no addresses", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetAddresses.mockResolvedValue([]);
        const result = yield (0, Address_service_1.getAddressesS)(userId);
        (0, vitest_1.expect)(result).toEqual([]);
    }));
    (0, vitest_1.it)("should throw an error if getting addresses fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetAddresses.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_service_1.getAddressesS)(userId)).rejects.toThrow(mockError);
    }));
});
// =====================================
// getAddressS
// =====================================
(0, vitest_1.describe)("getAddressS", () => {
    (0, vitest_1.it)("should return address successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetAddress.mockResolvedValue(savedAddress);
        const result = yield (0, Address_service_1.getAddressS)(addressId);
        (0, vitest_1.expect)(mockGetAddress).toHaveBeenCalledWith(addressId);
        (0, vitest_1.expect)(mockGetAddress).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(result).toEqual(savedAddress);
    }));
    (0, vitest_1.it)("should return null if address does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetAddress.mockResolvedValue(null);
        const result = yield (0, Address_service_1.getAddressS)(addressId);
        (0, vitest_1.expect)(result).toBeNull();
    }));
    (0, vitest_1.it)("should throw an error if getting address fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetAddress.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_service_1.getAddressS)(addressId)).rejects.toThrow(mockError);
    }));
});
// =====================================
// updateAddressS
// =====================================
(0, vitest_1.describe)("updateAddressS", () => {
    (0, vitest_1.it)("should update address and add updatedAt", () => __awaiter(void 0, void 0, void 0, function* () {
        mockUpdateAddress.mockResolvedValue(savedAddress);
        const updatedData = {
            city: "Alexandria",
            addressLine1: "New Street",
        };
        const result = yield (0, Address_service_1.updateAddressS)(addressId, updatedData);
        (0, vitest_1.expect)(mockUpdateAddress).toHaveBeenCalledWith(addressId, vitest_1.expect.objectContaining(Object.assign(Object.assign({}, updatedData), { updatedAt: vitest_1.expect.any(Date) })));
        (0, vitest_1.expect)(mockUpdateAddress).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(result).toEqual(savedAddress);
    }));
    (0, vitest_1.it)("should throw an error if updating address fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const updatedData = {
            city: "Alexandria",
        };
        mockUpdateAddress.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_service_1.updateAddressS)(addressId, updatedData)).rejects.toThrow(mockError);
        (0, vitest_1.expect)(mockUpdateAddress).toHaveBeenCalledOnce();
    }));
});
// =====================================
// setAddressDefaultS
// =====================================
(0, vitest_1.describe)("setAddressDefaultS", () => {
    (0, vitest_1.it)("should make address default successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const defaultAddress = Object.assign(Object.assign({}, savedAddress), { isDefault: true });
        mockMakeDefault.mockResolvedValue(defaultAddress);
        const result = yield (0, Address_service_1.setAddressDefaultS)(userId, addressId);
        (0, vitest_1.expect)(mockMakeDefault).toHaveBeenCalledWith(userId, addressId);
        (0, vitest_1.expect)(mockMakeDefault).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(result).toEqual(defaultAddress);
    }));
    (0, vitest_1.it)("should throw an error if makeDefault fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockMakeDefault.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_service_1.setAddressDefaultS)(userId, addressId)).rejects.toThrow(mockError);
        (0, vitest_1.expect)(mockMakeDefault).toHaveBeenCalledWith(userId, addressId);
    }));
});
// =====================================
// setAddressUnDefaultS
// =====================================
(0, vitest_1.describe)("setAddressUnDefaultS", () => {
    (0, vitest_1.it)("should set address as non-default", () => __awaiter(void 0, void 0, void 0, function* () {
        const nonDefaultAddress = Object.assign(Object.assign({}, savedAddress), { isDefault: false });
        mockSetAddressUnDefault.mockResolvedValue(nonDefaultAddress);
        const result = yield (0, Address_service_1.setAddressUnDefaultS)(addressId);
        (0, vitest_1.expect)(mockSetAddressUnDefault).toHaveBeenCalledWith(addressId);
        (0, vitest_1.expect)(mockSetAddressUnDefault).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(result).toEqual(nonDefaultAddress);
    }));
    (0, vitest_1.it)("should throw an error if setting address as non-default fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockSetAddressUnDefault.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_service_1.setAddressUnDefaultS)(addressId)).rejects.toThrow(mockError);
        (0, vitest_1.expect)(mockSetAddressUnDefault).toHaveBeenCalledWith(addressId);
    }));
});
// =====================================
// deleteAddressS
// =====================================
(0, vitest_1.describe)("deleteAddressS", () => {
    (0, vitest_1.it)("should delete address successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        mockDeleteAddress.mockResolvedValue(savedAddress);
        const result = yield (0, Address_service_1.deleteAddressS)(addressId);
        (0, vitest_1.expect)(mockDeleteAddress).toHaveBeenCalledWith(addressId);
        (0, vitest_1.expect)(mockDeleteAddress).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(result).toEqual(savedAddress);
    }));
    (0, vitest_1.it)("should throw an error if deleting address fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockDeleteAddress.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_service_1.deleteAddressS)(addressId)).rejects.toThrow(mockError);
        (0, vitest_1.expect)(mockDeleteAddress).toHaveBeenCalledWith(addressId);
    }));
});
//# sourceMappingURL=Address.service.test.js.map