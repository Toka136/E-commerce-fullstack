import { beforeEach, describe, expect, it, vi } from "vitest";

// ==================== Mocks ====================

const {
  mockAddAddress,
  mockDeleteAddress,
  mockGetAddress,
  mockGetAddresses,
  mockMakeDefault,
  mockSetAddressUnDefault,
  mockThereisDefault,
  mockUpdateAddress,
} = vi.hoisted(() => ({
  mockAddAddress: vi.fn(),
  mockDeleteAddress: vi.fn(),
  mockGetAddress: vi.fn(),
  mockGetAddresses: vi.fn(),
  mockMakeDefault: vi.fn(),
  mockSetAddressUnDefault: vi.fn(),
  mockThereisDefault: vi.fn(),
  mockUpdateAddress: vi.fn(),
}));

vi.mock("../../modules/Address/Address.repo", () => ({
  addAddress: mockAddAddress,
  deleteAddress: mockDeleteAddress,
  getAddress: mockGetAddress,
  getAddresses: mockGetAddresses,
  makeDefault: mockMakeDefault,
  setAddressUnDefault: mockSetAddressUnDefault,
  thereisDefault: mockThereisDefault,
  updateAddress: mockUpdateAddress,
}));

import {
  addAddressS,
  deleteAddressS,
  getAddressS,
  getAddressesS,
  setAddressDefaultS,
  setAddressUnDefaultS,
  updateAddressS,
} from "../../modules/Address/Address.service";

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
} as Parameters<typeof addAddressS>[0];

const savedAddress = {
  id: addressId,
  ...addressData,
  userId,
};

const addresses = [savedAddress];

const mockError = new Error("Database Error");

// ==================== Reset Mocks ====================

beforeEach(() => {
  vi.clearAllMocks();
});

// =====================================
// addAddressS
// =====================================

describe("addAddressS", () => {
  it("should add address as default if user has no default address", async () => {
    mockThereisDefault.mockResolvedValue(null);
    mockAddAddress.mockResolvedValue({
      ...savedAddress,
      isDefault: true,
    });

    const result = await addAddressS({ ...addressData }, userId);

    expect(mockThereisDefault).toHaveBeenCalledWith(userId);

    expect(mockAddAddress).toHaveBeenCalledWith({
      address: expect.objectContaining({
        isDefault: true,
      }),
      userId,
    });

    expect(mockAddAddress).toHaveBeenCalledOnce();

    expect(result).toEqual({
      ...savedAddress,
      isDefault: true,
    });
  });

  it("should add address as non-default if user already has a default address", async () => {
    mockThereisDefault.mockResolvedValue(savedAddress);
    mockAddAddress.mockResolvedValue({
      ...savedAddress,
      isDefault: false,
    });

    const result = await addAddressS({ ...addressData }, userId);

    expect(mockThereisDefault).toHaveBeenCalledWith(userId);

    expect(mockAddAddress).toHaveBeenCalledWith({
      address: expect.objectContaining({
        isDefault: false,
      }),
      userId,
    });

    expect(result).toEqual({
      ...savedAddress,
      isDefault: false,
    });
  });

  it("should throw an error if thereisDefault fails", async () => {
    mockThereisDefault.mockRejectedValue(mockError);

    await expect(
      addAddressS({ ...addressData }, userId)
    ).rejects.toThrow(mockError);

    expect(mockThereisDefault).toHaveBeenCalledWith(userId);
    expect(mockAddAddress).not.toHaveBeenCalled();
  });

  it("should throw an error if adding address fails", async () => {
    mockThereisDefault.mockResolvedValue(null);
    mockAddAddress.mockRejectedValue(mockError);

    await expect(
      addAddressS({ ...addressData }, userId)
    ).rejects.toThrow(mockError);

    expect(mockThereisDefault).toHaveBeenCalledOnce();
    expect(mockAddAddress).toHaveBeenCalledOnce();
  });
});

// =====================================
// getAddressesS
// =====================================

describe("getAddressesS", () => {
  it("should return all addresses of the user", async () => {
    mockGetAddresses.mockResolvedValue(addresses);

    const result = await getAddressesS(userId);

    expect(mockGetAddresses).toHaveBeenCalledWith(userId);
    expect(mockGetAddresses).toHaveBeenCalledOnce();

    expect(result).toEqual(addresses);
  });

  it("should return empty array if user has no addresses", async () => {
    mockGetAddresses.mockResolvedValue([]);

    const result = await getAddressesS(userId);

    expect(result).toEqual([]);
  });

  it("should throw an error if getting addresses fails", async () => {
    mockGetAddresses.mockRejectedValue(mockError);

    await expect(getAddressesS(userId)).rejects.toThrow(mockError);
  });
});

// =====================================
// getAddressS
// =====================================

describe("getAddressS", () => {
  it("should return address successfully", async () => {
    mockGetAddress.mockResolvedValue(savedAddress);

    const result = await getAddressS(addressId);

    expect(mockGetAddress).toHaveBeenCalledWith(addressId);
    expect(mockGetAddress).toHaveBeenCalledOnce();

    expect(result).toEqual(savedAddress);
  });

  it("should return null if address does not exist", async () => {
    mockGetAddress.mockResolvedValue(null);

    const result = await getAddressS(addressId);

    expect(result).toBeNull();
  });

  it("should throw an error if getting address fails", async () => {
    mockGetAddress.mockRejectedValue(mockError);

    await expect(getAddressS(addressId)).rejects.toThrow(mockError);
  });
});

// =====================================
// updateAddressS
// =====================================

describe("updateAddressS", () => {
  it("should update address and add updatedAt", async () => {
    mockUpdateAddress.mockResolvedValue(savedAddress);

    const updatedData = {
      city: "Alexandria",
      addressLine1: "New Street",
    } as Parameters<typeof updateAddressS>[1];

    const result = await updateAddressS(addressId, updatedData);

    expect(mockUpdateAddress).toHaveBeenCalledWith(
      addressId,
      expect.objectContaining({
        ...updatedData,
        updatedAt: expect.any(Date),
      })
    );

    expect(mockUpdateAddress).toHaveBeenCalledOnce();
    expect(result).toEqual(savedAddress);
  });

  it("should throw an error if updating address fails", async () => {
    const updatedData = {
      city: "Alexandria",
    } as Parameters<typeof updateAddressS>[1];

    mockUpdateAddress.mockRejectedValue(mockError);

    await expect(
      updateAddressS(addressId, updatedData)
    ).rejects.toThrow(mockError);

    expect(mockUpdateAddress).toHaveBeenCalledOnce();
  });
});

// =====================================
// setAddressDefaultS
// =====================================

describe("setAddressDefaultS", () => {
  it("should make address default successfully", async () => {
    const defaultAddress = {
      ...savedAddress,
      isDefault: true,
    };

    mockMakeDefault.mockResolvedValue(defaultAddress);

    const result = await setAddressDefaultS(userId, addressId);

    expect(mockMakeDefault).toHaveBeenCalledWith(userId, addressId);
    expect(mockMakeDefault).toHaveBeenCalledOnce();

    expect(result).toEqual(defaultAddress);
  });

  it("should throw an error if makeDefault fails", async () => {
    mockMakeDefault.mockRejectedValue(mockError);

    await expect(
      setAddressDefaultS(userId, addressId)
    ).rejects.toThrow(mockError);

    expect(mockMakeDefault).toHaveBeenCalledWith(userId, addressId);
  });
});

// =====================================
// setAddressUnDefaultS
// =====================================

describe("setAddressUnDefaultS", () => {
  it("should set address as non-default", async () => {
    const nonDefaultAddress = {
      ...savedAddress,
      isDefault: false,
    };

    mockSetAddressUnDefault.mockResolvedValue(nonDefaultAddress);

    const result = await setAddressUnDefaultS(addressId);

    expect(mockSetAddressUnDefault).toHaveBeenCalledWith(addressId);
    expect(mockSetAddressUnDefault).toHaveBeenCalledOnce();

    expect(result).toEqual(nonDefaultAddress);
  });

  it("should throw an error if setting address as non-default fails", async () => {
    mockSetAddressUnDefault.mockRejectedValue(mockError);

    await expect(
      setAddressUnDefaultS(addressId)
    ).rejects.toThrow(mockError);

    expect(mockSetAddressUnDefault).toHaveBeenCalledWith(addressId);
  });
});

// =====================================
// deleteAddressS
// =====================================

describe("deleteAddressS", () => {
  it("should delete address successfully", async () => {
    mockDeleteAddress.mockResolvedValue(savedAddress);

    const result = await deleteAddressS(addressId);

    expect(mockDeleteAddress).toHaveBeenCalledWith(addressId);
    expect(mockDeleteAddress).toHaveBeenCalledOnce();

    expect(result).toEqual(savedAddress);
  });

  it("should throw an error if deleting address fails", async () => {
    mockDeleteAddress.mockRejectedValue(mockError);

    await expect(
      deleteAddressS(addressId)
    ).rejects.toThrow(mockError);

    expect(mockDeleteAddress).toHaveBeenCalledWith(addressId);
  });
});