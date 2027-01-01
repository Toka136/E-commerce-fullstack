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
const { mockCreate, mockFindMany, mockFindUnique, mockUpdate, mockDelete, mockUpdateMany, mockFindFirst, mockTransaction, } = vitest_1.vi.hoisted(() => ({
    mockCreate: vitest_1.vi.fn(),
    mockFindMany: vitest_1.vi.fn(),
    mockFindUnique: vitest_1.vi.fn(),
    mockUpdate: vitest_1.vi.fn(),
    mockDelete: vitest_1.vi.fn(),
    mockUpdateMany: vitest_1.vi.fn(),
    mockFindFirst: vitest_1.vi.fn(),
    mockTransaction: vitest_1.vi.fn(),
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
        $transaction: mockTransaction,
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
const addresses = [
    addressCreated,
    {
        id: "address-456",
        userId,
        addressLine1: "Second Street",
        title: "Work",
        city: "Giza",
        country: "Egypt",
        isDefault: true,
    },
];
const mockError = new Error("Database Error");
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
        (0, vitest_1.expect)(mockCreate).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(result).toEqual(addressCreated);
    }));
    (0, vitest_1.it)("should throw an error if Prisma create fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const input = {
            address: addressData,
            userId,
        };
        mockCreate.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_repo_1.addAddress)(input)).rejects.toThrow(mockError);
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
        (0, vitest_1.expect)(mockFindMany).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(result).toEqual(addresses);
    }));
    (0, vitest_1.it)("should return an empty array if user has no addresses", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindMany.mockResolvedValue([]);
        const result = yield (0, Address_repo_1.getAddresses)(userId);
        (0, vitest_1.expect)(result).toEqual([]);
    }));
    (0, vitest_1.it)("should throw an error if Prisma findMany fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindMany.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_repo_1.getAddresses)(userId)).rejects.toThrow(mockError);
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
    (0, vitest_1.it)("should throw an error if Prisma findUnique fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindUnique.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_repo_1.getAddress)(addressId)).rejects.toThrow(mockError);
    }));
});
// ======================================================
// updateAddress
// ======================================================
(0, vitest_1.describe)("updateAddress", () => {
    (0, vitest_1.it)("should update an address by its ID", () => __awaiter(void 0, void 0, void 0, function* () {
        const updatedData = {
            city: "Alexandria",
            addressLine1: "New Street",
        };
        const updatedAddress = Object.assign(Object.assign({}, addressCreated), updatedData);
        mockUpdate.mockResolvedValue(updatedAddress);
        const result = yield (0, Address_repo_1.updateAddress)(addressId, updatedData);
        (0, vitest_1.expect)(mockUpdate).toHaveBeenCalledWith({
            where: { id: addressId },
            data: Object.assign({}, updatedData),
        });
        (0, vitest_1.expect)(mockUpdate).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(result).toEqual(updatedAddress);
    }));
    (0, vitest_1.it)("should throw an error if Prisma update fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const updatedData = {
            city: "Alexandria",
        };
        mockUpdate.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_repo_1.updateAddress)(addressId, updatedData)).rejects.toThrow(mockError);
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
        (0, vitest_1.expect)(mockDelete).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(result).toEqual(addressCreated);
    }));
    (0, vitest_1.it)("should throw an error if Prisma delete fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockDelete.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_repo_1.deleteAddress)(addressId)).rejects.toThrow(mockError);
    }));
});
// ======================================================
// makeDefault
// ======================================================
(0, vitest_1.describe)("makeDefault", () => {
    (0, vitest_1.it)("should remove old default and set the new address as default", () => __awaiter(void 0, void 0, void 0, function* () {
        const updateManyResult = {
            count: 1,
        };
        const defaultAddress = Object.assign(Object.assign({}, addressCreated), { isDefault: true });
        mockUpdateMany.mockResolvedValue(updateManyResult);
        mockUpdate.mockResolvedValue(defaultAddress);
        mockTransaction.mockResolvedValue([
            updateManyResult,
            defaultAddress,
        ]);
        const result = yield (0, Address_repo_1.makeDefault)(userId, addressId);
        // Check removing the previous default address
        (0, vitest_1.expect)(mockUpdateMany).toHaveBeenCalledWith({
            where: {
                userId,
                isDefault: true,
            },
            data: {
                isDefault: false,
            },
        });
        // Check setting the new default address
        (0, vitest_1.expect)(mockUpdate).toHaveBeenCalledWith({
            where: {
                id: addressId,
            },
            data: {
                isDefault: true,
            },
        });
        (0, vitest_1.expect)(mockTransaction).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(result).toEqual(defaultAddress);
    }));
    (0, vitest_1.it)("should throw an error if transaction fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockTransaction.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_repo_1.makeDefault)(userId, addressId)).rejects.toThrow(mockError);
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
        (0, vitest_1.expect)(mockUpdate).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(result).toEqual(nonDefaultAddress);
    }));
    (0, vitest_1.it)("should throw an error if Prisma update fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockUpdate.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_repo_1.setAddressUnDefault)(addressId)).rejects.toThrow(mockError);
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
        (0, vitest_1.expect)(mockFindFirst).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(result).toEqual(defaultAddress);
    }));
    (0, vitest_1.it)("should return null if user has no default address", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindFirst.mockResolvedValue(null);
        const result = yield (0, Address_repo_1.thereisDefault)(userId);
        (0, vitest_1.expect)(result).toBeNull();
    }));
    (0, vitest_1.it)("should throw an error if Prisma findFirst fails", () => __awaiter(void 0, void 0, void 0, function* () {
        mockFindFirst.mockRejectedValue(mockError);
        yield (0, vitest_1.expect)((0, Address_repo_1.thereisDefault)(userId)).rejects.toThrow(mockError);
    }));
});
//# sourceMappingURL=Address.repo.test.js.map