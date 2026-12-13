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
const { mockCreate, mockFindMany, mockFindUnique, mockUpdate, mockDelete, mockUpdateMany, mockFindFirst, } = vitest_1.vi.hoisted(() => ({
    mockCreate: vitest_1.vi.fn(),
    mockFindMany: vitest_1.vi.fn(),
    mockFindUnique: vitest_1.vi.fn(),
    mockUpdate: vitest_1.vi.fn(),
    mockDelete: vitest_1.vi.fn(),
    mockUpdateMany: vitest_1.vi.fn(),
    mockFindFirst: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../config/prisma", () => ({
    prisma: {
        address: {
            create: mockCreate,
            findMany: mockFindMany,
            findUnique: mockFindUnique,
            update: mockUpdate,
            delete: mockDelete,
            updateMany: mockUpdateMany,
            findFirst: mockFindFirst,
        },
    },
}));
const Address_repo_1 = require("../../modules/Address/Address.repo");
// ==================== Test Data ====================
const userId = "user-123";
const addressId = "address-123";
const addressData = {
    addressLine1: "123 Main Street",
    addressLine2: "Apt 4B",
    title: "Home",
    city: "Cairo",
    state: "Giza",
    country: "Egypt",
    isDefault: false,
    postalCode: "12345",
    mobile: "123-456-7890",
};
const addressCreated = Object.assign({ id: addressId, userId }, addressData);
const addresses = [addressCreated, {
        id: "address-456",
        userId,
        street: "Second Street",
        city: "Giza",
        country: "Egypt",
        isDefault: true,
    }];
// ==================== Reset Mocks ====================
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
});
// ======================================================
// addAddress
// ======================================================
(0, vitest_1.describe)("addAddress", () => {
    (0, vitest_1.it)("should create a new address with userId", () => __awaiter(void 0, void 0, void 0, function* () {
        const input = {
            address: addressData,
            userId,
        };
        mockCreate.mockResolvedValue(addressCreated);
        const result = yield (0, Address_repo_1.addAddress)(input);
        (0, vitest_1.expect)(mockCreate).toHaveBeenCalledWith({
            data: Object.assign(Object.assign({}, addressData), { userId }),
        });
        (0, vitest_1.expect)(result).toEqual(addressCreated);
    }));
    (0, vitest_1.it)("should throw an error if Prisma create fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const input = {
            address: addressData,
            userId,
        };
        const error = new Error("Database Error");
        mockCreate.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, Address_repo_1.addAddress)(input)).rejects.toThrow("Database Error");
    }));
});
// ======================================================
// getAddresses
// ======================================================
(0, vitest_1.describe)("getAddresses", () => {
    (0, vitest_1.it)("should return all addresses belonging to the user", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindMany.mockResolvedValue(addresses);
        const result = yield (0, Address_repo_1.getAddresses)(userId);
        (0, vitest_1.expect)(mockFindMany).toHaveBeenCalledWith({
            where: { userId },
        });
        (0, vitest_1.expect)(result).toEqual(addresses);
    }));
    (0, vitest_1.it)("should return an empty array if user has no addresses", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindMany.mockResolvedValue([]);
        const result = yield (0, Address_repo_1.getAddresses)(userId);
        (0, vitest_1.expect)(result).toEqual([]);
    }));
});
// ======================================================
// getAddress
// ======================================================
(0, vitest_1.describe)("getAddress", () => {
    (0, vitest_1.it)("should return an address by its ID", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindUnique.mockResolvedValue(addressCreated);
        const result = yield (0, Address_repo_1.getAddress)(addressId);
        (0, vitest_1.expect)(mockFindUnique).toHaveBeenCalledWith({
            where: { id: addressId },
        });
        (0, vitest_1.expect)(result).toEqual(addressCreated);
    }));
    (0, vitest_1.it)("should return null if address does not exist", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindUnique.mockResolvedValue(null);
        const result = yield (0, Address_repo_1.getAddress)(addressId);
        (0, vitest_1.expect)(result).toBeNull();
    }));
});
// ======================================================
// updateAddress
// ======================================================
(0, vitest_1.describe)("updateAddress", () => {
    (0, vitest_1.it)("should update an address by its ID", () => __awaiter(void 0, void 0, void 0, function* () {
        const updatedData = {
            updatedAt: new Date(),
            city: "Alexandria",
            street: "New Street",
        };
        const updatedAddress = Object.assign(Object.assign({}, addressCreated), updatedData);
        mockUpdate.mockResolvedValue(updatedAddress);
        const result = yield (0, Address_repo_1.updateAddress)(addressId, updatedData);
        (0, vitest_1.expect)(mockUpdate).toHaveBeenCalledWith({
            where: { id: addressId },
            data: Object.assign({}, updatedData),
        });
        (0, vitest_1.expect)(result).toEqual(updatedAddress);
    }));
});
// ======================================================
// deleteAddress
// ======================================================
(0, vitest_1.describe)("deleteAddress", () => {
    (0, vitest_1.it)("should delete an address by its ID", () => __awaiter(void 0, void 0, void 0, function* () {
        mockDelete.mockResolvedValue(addressCreated);
        const result = yield (0, Address_repo_1.deleteAddress)(addressId);
        (0, vitest_1.expect)(mockDelete).toHaveBeenCalledWith({
            where: { id: addressId },
        });
        (0, vitest_1.expect)(result).toEqual(addressCreated);
    }));
});
// ======================================================
// removeDefaultAddress
// ======================================================
(0, vitest_1.describe)("removeDefaultAddress", () => {
    (0, vitest_1.it)("should remove default status from all user's default addresses", () => __awaiter(void 0, void 0, void 0, function* () {
        const updateResult = {
            count: 1,
        };
        mockUpdateMany.mockResolvedValue(updateResult);
        const result = yield (0, Address_repo_1.removeDefaultAddress)(userId);
        (0, vitest_1.expect)(mockUpdateMany).toHaveBeenCalledWith({
            where: {
                userId,
                isDefault: true,
            },
            data: {
                isDefault: false,
            },
        });
        (0, vitest_1.expect)(result).toEqual(updateResult);
    }));
});
// ======================================================
// setAddressDefault
// ======================================================
(0, vitest_1.describe)("setAddressDefault", () => {
    (0, vitest_1.it)("should set an address as default", () => __awaiter(void 0, void 0, void 0, function* () {
        const defaultAddress = Object.assign(Object.assign({}, addressCreated), { isDefault: true });
        mockUpdate.mockResolvedValue(defaultAddress);
        const result = yield (0, Address_repo_1.setAddressDefault)(addressId);
        (0, vitest_1.expect)(mockUpdate).toHaveBeenCalledWith({
            where: { id: addressId },
            data: { isDefault: true },
        });
        (0, vitest_1.expect)(result).toEqual(defaultAddress);
    }));
});
// ======================================================
// setAddressUnDefault
// ======================================================
(0, vitest_1.describe)("setAddressUnDefault", () => {
    (0, vitest_1.it)("should remove default status from an address", () => __awaiter(void 0, void 0, void 0, function* () {
        const nonDefaultAddress = Object.assign(Object.assign({}, addressCreated), { isDefault: false });
        mockUpdate.mockResolvedValue(nonDefaultAddress);
        const result = yield (0, Address_repo_1.setAddressUnDefault)(addressId);
        (0, vitest_1.expect)(mockUpdate).toHaveBeenCalledWith({
            where: { id: addressId },
            data: { isDefault: false },
        });
        (0, vitest_1.expect)(result).toEqual(nonDefaultAddress);
    }));
});
// ======================================================
// thereisDefault
// ======================================================
(0, vitest_1.describe)("thereisDefault", () => {
    (0, vitest_1.it)("should return the user's default address", () => __awaiter(void 0, void 0, void 0, function* () {
        const defaultAddress = Object.assign(Object.assign({}, addressCreated), { isDefault: true });
        mockFindFirst.mockResolvedValue(defaultAddress);
        const result = yield (0, Address_repo_1.thereisDefault)(userId);
        (0, vitest_1.expect)(mockFindFirst).toHaveBeenCalledWith({
            where: {
                userId,
                isDefault: true,
            },
        });
        (0, vitest_1.expect)(result).toEqual(defaultAddress);
    }));
    (0, vitest_1.it)("should return null if user has no default address", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindFirst.mockResolvedValue(null);
        const result = yield (0, Address_repo_1.thereisDefault)(userId);
        (0, vitest_1.expect)(result).toBeNull();
    }));
});
//# sourceMappingURL=Address.repo.test.js.map