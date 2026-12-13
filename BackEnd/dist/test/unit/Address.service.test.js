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
// 1. Mock repository functions
const { mockAddAddress, mockDeleteAddress, mockGetAddress, mockGetAddresses, mockRemoveDefaultAddress, mockSetAddressDefault, mockSetAddressUnDefault, mockThereisDefault, mockUpdateAddress, } = vitest_1.vi.hoisted(() => ({
    mockAddAddress: vitest_1.vi.fn(),
    mockDeleteAddress: vitest_1.vi.fn(),
    mockGetAddress: vitest_1.vi.fn(),
    mockGetAddresses: vitest_1.vi.fn(),
    mockRemoveDefaultAddress: vitest_1.vi.fn(),
    mockSetAddressDefault: vitest_1.vi.fn(),
    mockSetAddressUnDefault: vitest_1.vi.fn(),
    mockThereisDefault: vitest_1.vi.fn(),
    mockUpdateAddress: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../modules/Address/Address.repo", () => ({
    addAddress: mockAddAddress,
    deleteAddress: mockDeleteAddress,
    getAddress: mockGetAddress,
    getAddresses: mockGetAddresses,
    removeDefaultAddress: mockRemoveDefaultAddress,
    setAddressDefault: mockSetAddressDefault,
    setAddressUnDefault: mockSetAddressUnDefault,
    thereisDefault: mockThereisDefault,
    updateAddress: mockUpdateAddress,
}));
const Address_service_1 = require("../../modules/Address/Address.service");
// Test data
const userId = "user-123";
const addressId = "address-123";
const addressData = {
    title: "Home",
    addressLine1: "123 Main St",
    state: "CA",
    postalCode: "90001",
    mobile: "1234567890",
    street: "Main Street",
    city: "Cairo",
    country: "Egypt",
    isDefault: false,
};
const savedAddress = Object.assign(Object.assign({ id: addressId }, addressData), { userId });
const addresses = [savedAddress];
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
});
// =====================================
// addAddressS
// =====================================
(0, vitest_1.describe)("addAddressS", () => {
    (0, vitest_1.it)("should add address as default if user has no default address", () => __awaiter(void 0, void 0, void 0, function* () {
        mockThereisDefault.mockResolvedValue(null);
        mockAddAddress.mockResolvedValue(savedAddress);
        const result = yield (0, Address_service_1.addAddressS)(addressData, userId);
        (0, vitest_1.expect)(mockThereisDefault).toHaveBeenCalledWith(userId);
        (0, vitest_1.expect)(mockAddAddress).toHaveBeenCalledWith({
            address: vitest_1.expect.objectContaining({
                isDefault: true,
            }),
            userId,
        });
        (0, vitest_1.expect)(result).toEqual(savedAddress);
    }));
    (0, vitest_1.it)("should add address as non-default if user already has a default address", () => __awaiter(void 0, void 0, void 0, function* () {
        mockThereisDefault.mockResolvedValue(savedAddress);
        mockAddAddress.mockResolvedValue(savedAddress);
        const result = yield (0, Address_service_1.addAddressS)(addressData, userId);
        (0, vitest_1.expect)(mockThereisDefault).toHaveBeenCalledWith(userId);
        (0, vitest_1.expect)(mockAddAddress).toHaveBeenCalledWith({
            address: vitest_1.expect.objectContaining({
                isDefault: false,
            }),
            userId,
        });
        (0, vitest_1.expect)(result).toEqual(savedAddress);
    }));
    (0, vitest_1.it)("should throw an error if thereisDefault fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockThereisDefault.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Address_service_1.addAddressS)(addressData, userId)).rejects.toThrow("Database Error");
        (0, vitest_1.expect)(mockAddAddress).not.toHaveBeenCalled();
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
        (0, vitest_1.expect)(result).toEqual(addresses);
    }));
    (0, vitest_1.it)("should return empty array if user has no addresses", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetAddresses.mockResolvedValue([]);
        const result = yield (0, Address_service_1.getAddressesS)(userId);
        (0, vitest_1.expect)(result).toEqual([]);
    }));
});
// =====================================
// getAddressS
// =====================================
(0, vitest_1.describe)("getAddressS", () => {
    (0, vitest_1.it)("should return address if it belongs to the user", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetAddress.mockResolvedValue(savedAddress);
        const result = yield (0, Address_service_1.getAddressS)(userId, addressId);
        (0, vitest_1.expect)(mockGetAddress).toHaveBeenCalledWith(addressId);
        (0, vitest_1.expect)(result).toEqual(savedAddress);
    }));
    (0, vitest_1.it)("should throw an error if address belongs to another user", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetAddress.mockResolvedValue(Object.assign(Object.assign({}, savedAddress), { userId: "another-user" }));
        yield (0, vitest_1.expect)((0, Address_service_1.getAddressS)(userId, addressId)).rejects.toThrow("You are not authorized");
        (0, vitest_1.expect)(mockGetAddress).toHaveBeenCalledWith(addressId);
    }));
    (0, vitest_1.it)("should return null if address does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetAddress.mockResolvedValue(null);
        const result = yield (0, Address_service_1.getAddressS)(userId, addressId);
        (0, vitest_1.expect)(result).toBeNull();
    }));
});
// =====================================
// updateAddressS
// =====================================
(0, vitest_1.describe)("updateAddressS", () => {
    (0, vitest_1.it)("should update address and add updatedAt", () => __awaiter(void 0, void 0, void 0, function* () {
        const updatedData = {
            city: "Alexandria",
            street: "New Street",
            updatedAt: new Date(),
        };
        mockUpdateAddress.mockResolvedValue(Object.assign(Object.assign({}, savedAddress), updatedData));
        const result = yield (0, Address_service_1.updateAddressS)(addressId, updatedData);
        (0, vitest_1.expect)(mockUpdateAddress).toHaveBeenCalledWith(addressId, vitest_1.expect.objectContaining(Object.assign(Object.assign({}, updatedData), { updatedAt: vitest_1.expect.any(Date) })));
        (0, vitest_1.expect)(result).toEqual(Object.assign(Object.assign({}, savedAddress), updatedData));
    }));
});
// =====================================
// setAddressDefaultS
// =====================================
(0, vitest_1.describe)("setAddressDefaultS", () => {
    (0, vitest_1.it)("should remove previous default address then set the new one as default", () => __awaiter(void 0, void 0, void 0, function* () {
        mockRemoveDefaultAddress.mockResolvedValue({ count: 1 });
        mockSetAddressDefault.mockResolvedValue(Object.assign(Object.assign({}, savedAddress), { isDefault: true }));
        const result = yield (0, Address_service_1.setAddressDefaultS)(userId, addressId);
        (0, vitest_1.expect)(mockRemoveDefaultAddress).toHaveBeenCalledWith(userId);
        (0, vitest_1.expect)(mockSetAddressDefault).toHaveBeenCalledWith(addressId);
        // Make sure the previous default is removed first
        const removeCallOrder = mockRemoveDefaultAddress.mock.invocationCallOrder[0];
        const setCallOrder = mockSetAddressDefault.mock.invocationCallOrder[0];
        (0, vitest_1.expect)(removeCallOrder).toBeDefined();
        (0, vitest_1.expect)(setCallOrder).toBeDefined();
        (0, vitest_1.expect)(removeCallOrder).toBeLessThan(setCallOrder);
    }));
    (0, vitest_1.it)("should not set new default if removing previous default fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockRemoveDefaultAddress.mockRejectedValue(new Error("Database Error"));
        yield (0, vitest_1.expect)((0, Address_service_1.setAddressDefaultS)(userId, addressId)).rejects.toThrow("Database Error");
        (0, vitest_1.expect)(mockSetAddressDefault).not.toHaveBeenCalled();
    }));
});
// =====================================
// setAddressUnDefaultS
// =====================================
(0, vitest_1.describe)("setAddressUnDefaultS", () => {
    (0, vitest_1.it)("should set address as non-default", () => __awaiter(void 0, void 0, void 0, function* () {
        mockSetAddressUnDefault.mockResolvedValue(Object.assign(Object.assign({}, savedAddress), { isDefault: false }));
        const result = yield (0, Address_service_1.setAddressUnDefaultS)(addressId);
        (0, vitest_1.expect)(mockSetAddressUnDefault).toHaveBeenCalledWith(addressId);
        (0, vitest_1.expect)(result).toEqual(Object.assign(Object.assign({}, savedAddress), { isDefault: false }));
    }));
});
// =====================================
// deleteAddressS
// =====================================
(0, vitest_1.describe)("deleteAddressS", () => {
    (0, vitest_1.it)("should delete address", () => __awaiter(void 0, void 0, void 0, function* () {
        mockDeleteAddress.mockResolvedValue(savedAddress);
        const result = yield (0, Address_service_1.deleteAddressS)(addressId);
        (0, vitest_1.expect)(mockDeleteAddress).toHaveBeenCalledWith(addressId);
        (0, vitest_1.expect)(result).toEqual(savedAddress);
    }));
});
//# sourceMappingURL=Address.service.test.js.map