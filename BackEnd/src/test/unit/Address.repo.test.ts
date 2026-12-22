import { beforeEach, describe, expect, it, vi } from "vitest";

// ==================== Mocks ====================

const {
  mockCreate,
  mockFindMany,
  mockFindUnique,
  mockUpdate,
  mockDelete,
  mockUpdateMany,
  mockFindFirst,
  mockTransaction,
} = vi.hoisted(() => ({
  mockCreate: vi.fn(),
  mockFindMany: vi.fn(),
  mockFindUnique: vi.fn(),
  mockUpdate: vi.fn(),
  mockDelete: vi.fn(),
  mockUpdateMany: vi.fn(),
  mockFindFirst: vi.fn(),
  mockTransaction: vi.fn(),
}));

vi.mock("../../config/prisma", () => ({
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

import {
  addAddress,
  getAddresses,
  getAddress,
  updateAddress,
  deleteAddress,
  makeDefault,
  setAddressUnDefault,
  thereisDefault,
} from "../../modules/Address/Address.repo";

import { address } from "../../modules/Address/Address.types";

// ==================== Test Data ====================

const userId = "user-123";
const addressId = "address-123";

const addressData: address = {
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

const addressCreated = {
  id: addressId,
  userId,
  ...addressData,
};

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

beforeEach(() => {
  vi.clearAllMocks();
});

// ======================================================
// addAddress
// ======================================================

describe("addAddress", () => {
  it("should create a new address with userId", async () => {
    const input = {
      address: addressData,
      userId,
    } as Parameters<typeof addAddress>[0];

    mockCreate.mockResolvedValue(addressCreated);

    const result = await addAddress(input);

    expect(mockCreate).toHaveBeenCalledWith({
      data: {
        ...addressData,
        userId,
      },
    });

    expect(mockCreate).toHaveBeenCalledOnce();
    expect(result).toEqual(addressCreated);
  });

  it("should throw an error if Prisma create fails", async () => {
    const input = {
      address: addressData,
      userId,
    } as Parameters<typeof addAddress>[0];

    mockCreate.mockRejectedValue(mockError);

    await expect(addAddress(input)).rejects.toThrow(mockError);
  });
});

// ======================================================
// getAddresses
// ======================================================

describe("getAddresses", () => {
  it("should return all addresses belonging to the user", async () => {
    mockFindMany.mockResolvedValue(addresses);

    const result = await getAddresses(userId);

    expect(mockFindMany).toHaveBeenCalledWith({
      where: { userId },
    });

    expect(mockFindMany).toHaveBeenCalledOnce();
    expect(result).toEqual(addresses);
  });

  it("should return an empty array if user has no addresses", async () => {
    mockFindMany.mockResolvedValue([]);

    const result = await getAddresses(userId);

    expect(result).toEqual([]);
  });

  it("should throw an error if Prisma findMany fails", async () => {
    mockFindMany.mockRejectedValue(mockError);

    await expect(getAddresses(userId)).rejects.toThrow(mockError);
  });
});

// ======================================================
// getAddress
// ======================================================

describe("getAddress", () => {
  it("should return an address by its ID", async () => {
    mockFindUnique.mockResolvedValue(addressCreated);

    const result = await getAddress(addressId);

    expect(mockFindUnique).toHaveBeenCalledWith({
      where: { id: addressId },
    });

    expect(result).toEqual(addressCreated);
  });

  it("should return null if address does not exist", async () => {
    mockFindUnique.mockResolvedValue(null);

    const result = await getAddress(addressId);

    expect(result).toBeNull();
  });

  it("should throw an error if Prisma findUnique fails", async () => {
    mockFindUnique.mockRejectedValue(mockError);

    await expect(getAddress(addressId)).rejects.toThrow(mockError);
  });
});

// ======================================================
// updateAddress
// ======================================================

describe("updateAddress", () => {
  it("should update an address by its ID", async () => {
    const updatedData = {
      city: "Alexandria",
      addressLine1: "New Street",
    } as Parameters<typeof updateAddress>[1];

    const updatedAddress = {
      ...addressCreated,
      ...updatedData,
    };

    mockUpdate.mockResolvedValue(updatedAddress);

    const result = await updateAddress(addressId, updatedData);

    expect(mockUpdate).toHaveBeenCalledWith({
      where: { id: addressId },
      data: { ...updatedData },
    });

    expect(mockUpdate).toHaveBeenCalledOnce();
    expect(result).toEqual(updatedAddress);
  });

  it("should throw an error if Prisma update fails", async () => {
    const updatedData = {
      city: "Alexandria",
    } as Parameters<typeof updateAddress>[1];

    mockUpdate.mockRejectedValue(mockError);

    await expect(
      updateAddress(addressId, updatedData)
    ).rejects.toThrow(mockError);
  });
});

// ======================================================
// deleteAddress
// ======================================================

describe("deleteAddress", () => {
  it("should delete an address by its ID", async () => {
    mockDelete.mockResolvedValue(addressCreated);

    const result = await deleteAddress(addressId);

    expect(mockDelete).toHaveBeenCalledWith({
      where: { id: addressId },
    });

    expect(mockDelete).toHaveBeenCalledOnce();
    expect(result).toEqual(addressCreated);
  });

  it("should throw an error if Prisma delete fails", async () => {
    mockDelete.mockRejectedValue(mockError);

    await expect(deleteAddress(addressId)).rejects.toThrow(mockError);
  });
});

// ======================================================
// makeDefault
// ======================================================

describe("makeDefault", () => {
  it("should remove old default and set the new address as default", async () => {
    const updateManyResult = {
      count: 1,
    };

    const defaultAddress = {
      ...addressCreated,
      isDefault: true,
    };

    mockUpdateMany.mockResolvedValue(updateManyResult);
    mockUpdate.mockResolvedValue(defaultAddress);

    mockTransaction.mockResolvedValue([
      updateManyResult,
      defaultAddress,
    ]);

    const result = await makeDefault(userId, addressId);

    // Check removing the previous default address
    expect(mockUpdateMany).toHaveBeenCalledWith({
      where: {
        userId,
        isDefault: true,
      },
      data: {
        isDefault: false,
      },
    });

    // Check setting the new default address
    expect(mockUpdate).toHaveBeenCalledWith({
      where: {
        id: addressId,
      },
      data: {
        isDefault: true,
      },
    });

    expect(mockTransaction).toHaveBeenCalledOnce();

    expect(result).toEqual(defaultAddress);
  });

  it("should throw an error if transaction fails", async () => {
    mockTransaction.mockRejectedValue(mockError);

    await expect(
      makeDefault(userId, addressId)
    ).rejects.toThrow(mockError);
  });
});

// ======================================================
// setAddressUnDefault
// ======================================================

describe("setAddressUnDefault", () => {
  it("should remove default status from an address", async () => {
    const nonDefaultAddress = {
      ...addressCreated,
      isDefault: false,
    };

    mockUpdate.mockResolvedValue(nonDefaultAddress);

    const result = await setAddressUnDefault(addressId);

    expect(mockUpdate).toHaveBeenCalledWith({
      where: { id: addressId },
      data: { isDefault: false },
    });

    expect(mockUpdate).toHaveBeenCalledOnce();
    expect(result).toEqual(nonDefaultAddress);
  });

  it("should throw an error if Prisma update fails", async () => {
    mockUpdate.mockRejectedValue(mockError);

    await expect(
      setAddressUnDefault(addressId)
    ).rejects.toThrow(mockError);
  });
});

// ======================================================
// thereisDefault
// ======================================================

describe("thereisDefault", () => {
  it("should return the user's default address", async () => {
    const defaultAddress = {
      ...addressCreated,
      isDefault: true,
    };

    mockFindFirst.mockResolvedValue(defaultAddress);

    const result = await thereisDefault(userId);

    expect(mockFindFirst).toHaveBeenCalledWith({
      where: {
        userId,
        isDefault: true,
      },
    });

    expect(mockFindFirst).toHaveBeenCalledOnce();
    expect(result).toEqual(defaultAddress);
  });

  it("should return null if user has no default address", async () => {
    mockFindFirst.mockResolvedValue(null);

    const result = await thereisDefault(userId);

    expect(result).toBeNull();
  });

  it("should throw an error if Prisma findFirst fails", async () => {
    mockFindFirst.mockRejectedValue(mockError);

    await expect(thereisDefault(userId)).rejects.toThrow(mockError);
  });
});