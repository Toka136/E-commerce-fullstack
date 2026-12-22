import { beforeEach, describe, expect, it, vi } from "vitest";
import { Request, Response } from "express";

const {
  mockAddAddressS,
  mockDeleteAddressS,
  mockGetAddressesS,
  mockGetAddressS,
  mockSetAddressDefaultS,
  mockUpdateAddressS,
  mockGetParam,
  mockGetUserId,
  mockSendSuccess,
} = vi.hoisted(() => ({
  mockAddAddressS: vi.fn(),
  mockDeleteAddressS: vi.fn(),
  mockGetAddressesS: vi.fn(),
  mockGetAddressS: vi.fn(),
  mockSetAddressDefaultS: vi.fn(),
  mockUpdateAddressS: vi.fn(),
  mockGetParam: vi.fn(),
  mockGetUserId: vi.fn(),
  mockSendSuccess: vi.fn(),
}));

vi.mock("../../modules/Address/Address.service", () => ({
  addAddressS: mockAddAddressS,
  deleteAddressS: mockDeleteAddressS,
  getAddressesS: mockGetAddressesS,
  getAddressS: mockGetAddressS,
  setAddressDefaultS: mockSetAddressDefaultS,
  updateAddressS: mockUpdateAddressS,
}));

vi.mock("../../modules/Address/utils/requestHelpers", () => ({
  getParam: mockGetParam,
  getUserId: mockGetUserId,
  sendSuccess: mockSendSuccess,
}));

import {
  addAddressC,
  deleteAddressC,
  getAddressesC,
  getAddressC,
  setAddressDefaultC,
  updateAddressC,
} from "../../modules/Address/Address.controller";

const userId = "user-123";
const addressId = "address-123";

const addressData = {
  city: "Cairo",
  country: "Egypt",
  addressLine1: "Main Street",
  isDefault: false,
};

const savedAddress = {
  id: addressId,
  ...addressData,
  userId,
};

const addresses = [savedAddress];

const createMocks = (body = {}) => {
  const req = {
    body,
    params: { addressId },
    user: { id: userId },
  } as unknown as Request;

  const res = {} as Response;

  return { req, res };
};

beforeEach(() => {
  vi.clearAllMocks();

  mockGetUserId.mockReturnValue(userId);
  mockGetParam.mockReturnValue(addressId);
});

// =====================================
// addAddressC
// =====================================

describe("addAddressC", () => {
  it("should add address successfully", async () => {
    const { req, res } = createMocks(addressData);

    mockAddAddressS.mockResolvedValue(savedAddress);

    await addAddressC(req, res);

    expect(mockGetUserId).toHaveBeenCalledWith(req);

    expect(mockAddAddressS).toHaveBeenCalledWith(
      addressData,
      userId
    );

    expect(mockSendSuccess).toHaveBeenCalledWith(
      res,
      "Address Added Successfully",
      savedAddress,
      201
    );
  });

  it("should throw error if getUserId fails", async () => {
    const { req, res } = createMocks(addressData);
    const error = new Error("You are not logged in");

    mockGetUserId.mockImplementation(() => {
      throw error;
    });

    await expect(addAddressC(req, res)).rejects.toThrow(error);

    expect(mockAddAddressS).not.toHaveBeenCalled();
    expect(mockSendSuccess).not.toHaveBeenCalled();
  });

  it("should throw service error", async () => {
    const { req, res } = createMocks(addressData);
    const error = new Error("Database Error");

    mockAddAddressS.mockRejectedValue(error);

    await expect(addAddressC(req, res)).rejects.toThrow(error);

    expect(mockSendSuccess).not.toHaveBeenCalled();
  });
});

// =====================================
// getAddressesC
// =====================================

describe("getAddressesC", () => {
  it("should return all addresses successfully", async () => {
    const { req, res } = createMocks();

    mockGetAddressesS.mockResolvedValue(addresses);

    await getAddressesC(req, res);

    expect(mockGetUserId).toHaveBeenCalledWith(req);
    expect(mockGetAddressesS).toHaveBeenCalledWith(userId);

    expect(mockSendSuccess).toHaveBeenCalledWith(
      res,
      "Addresses Found Successfully",
      addresses
    );
  });

  it("should throw error if getUserId fails", async () => {
    const { req, res } = createMocks();
    const error = new Error("You are not logged in");

    mockGetUserId.mockImplementation(() => {
      throw error;
    });

    await expect(getAddressesC(req, res)).rejects.toThrow(error);

    expect(mockGetAddressesS).not.toHaveBeenCalled();
    expect(mockSendSuccess).not.toHaveBeenCalled();
  });

  it("should throw service error", async () => {
    const { req, res } = createMocks();
    const error = new Error("Database Error");

    mockGetAddressesS.mockRejectedValue(error);

    await expect(getAddressesC(req, res)).rejects.toThrow(error);

    expect(mockSendSuccess).not.toHaveBeenCalled();
  });
});

// =====================================
// getAddressC
// =====================================

describe("getAddressC", () => {
  it("should return address successfully", async () => {
    const { req, res } = createMocks();

    mockGetAddressS.mockResolvedValue(savedAddress);

    await getAddressC(req, res);

    expect(mockGetParam).toHaveBeenCalledWith(req, "addressId");

    expect(mockGetAddressS).toHaveBeenCalledWith(addressId);

    expect(mockSendSuccess).toHaveBeenCalledWith(
      res,
      "Address Found Successfully",
      savedAddress
    );
  });

  it("should throw error if getParam fails", async () => {
    const { req, res } = createMocks();
    const error = new Error("Address Id is required");

    mockGetParam.mockImplementation(() => {
      throw error;
    });

    await expect(
      getAddressC(req, res)
    ).rejects.toThrow(error);

    expect(mockGetAddressS).not.toHaveBeenCalled();
    expect(mockSendSuccess).not.toHaveBeenCalled();
  });

  it("should throw service error", async () => {
    const { req, res } = createMocks();
    const error = new Error("Address Not Found");

    mockGetAddressS.mockRejectedValue(error);

    await expect(
      getAddressC(req, res)
    ).rejects.toThrow(error);

    expect(mockSendSuccess).not.toHaveBeenCalled();
  });
});

// =====================================
// updateAddressC
// =====================================

describe("updateAddressC", () => {
  it("should update address successfully", async () => {
    const { req, res } = createMocks({
      city: "Alexandria",
    });

    const updatedAddress = {
      ...savedAddress,
      city: "Alexandria",
    };

    mockUpdateAddressS.mockResolvedValue(updatedAddress);

    await updateAddressC(req, res);

    expect(mockGetParam).toHaveBeenCalledWith(req, "addressId");

    expect(mockUpdateAddressS).toHaveBeenCalledWith(
      addressId,
      req.body
    );

    expect(mockSendSuccess).toHaveBeenCalledWith(
      res,
      "Address Updated Successfully",
      updatedAddress
    );
  });

  it("should throw error if addressId is missing", async () => {
    const { req, res } = createMocks(addressData);
    const error = new Error("Address Id is required");

    mockGetParam.mockImplementation(() => {
      throw error;
    });

    await expect(
      updateAddressC(req, res)
    ).rejects.toThrow(error);

    expect(mockUpdateAddressS).not.toHaveBeenCalled();
    expect(mockSendSuccess).not.toHaveBeenCalled();
  });

  it("should throw service error", async () => {
    const { req, res } = createMocks(addressData);
    const error = new Error("Update Failed");

    mockUpdateAddressS.mockRejectedValue(error);

    await expect(
      updateAddressC(req, res)
    ).rejects.toThrow(error);

    expect(mockSendSuccess).not.toHaveBeenCalled();
  });
});

// =====================================
// deleteAddressC
// =====================================

describe("deleteAddressC", () => {
  it("should delete address successfully", async () => {
    const { req, res } = createMocks();

    mockDeleteAddressS.mockResolvedValue(savedAddress);

    await deleteAddressC(req, res);

    expect(mockGetParam).toHaveBeenCalledWith(req, "addressId");

    expect(mockDeleteAddressS).toHaveBeenCalledWith(addressId);

    expect(mockSendSuccess).toHaveBeenCalledWith(
      res,
      "Address Deleted Successfully",
      savedAddress
    );
  });

  it("should throw error if addressId is missing", async () => {
    const { req, res } = createMocks();
    const error = new Error("Address Id is required");

    mockGetParam.mockImplementation(() => {
      throw error;
    });

    await expect(deleteAddressC(req, res)).rejects.toThrow(error);

    expect(mockDeleteAddressS).not.toHaveBeenCalled();
    expect(mockSendSuccess).not.toHaveBeenCalled();
  });

  it("should throw service error", async () => {
    const { req, res } = createMocks();
    const error = new Error("Delete Failed");

    mockDeleteAddressS.mockRejectedValue(error);

    await expect(deleteAddressC(req, res)).rejects.toThrow(error);

    expect(mockSendSuccess).not.toHaveBeenCalled();
  });
});

// =====================================
// setAddressDefaultC
// =====================================

describe("setAddressDefaultC", () => {
  it("should set address as default successfully", async () => {
    const { req, res } = createMocks();

    const defaultAddress = {
      ...savedAddress,
      isDefault: true,
    };

    mockSetAddressDefaultS.mockResolvedValue(defaultAddress);

    await setAddressDefaultC(req, res);

    expect(mockGetUserId).toHaveBeenCalledWith(req);
    expect(mockGetParam).toHaveBeenCalledWith(req, "addressId");

    expect(mockSetAddressDefaultS).toHaveBeenCalledWith(
      userId,
      addressId
    );

    expect(mockSendSuccess).toHaveBeenCalledWith(
      res,
      "Address Set as Default Successfully",
      defaultAddress
    );
  });

  it("should throw error if getUserId fails", async () => {
    const { req, res } = createMocks();
    const error = new Error("You are not logged in");

    mockGetUserId.mockImplementation(() => {
      throw error;
    });

    await expect(
      setAddressDefaultC(req, res)
    ).rejects.toThrow(error);

    expect(mockSetAddressDefaultS).not.toHaveBeenCalled();
    expect(mockSendSuccess).not.toHaveBeenCalled();
  });

  it("should throw error if getParam fails", async () => {
    const { req, res } = createMocks();
    const error = new Error("Address Id is required");

    mockGetParam.mockImplementation(() => {
      throw error;
    });

    await expect(
      setAddressDefaultC(req, res)
    ).rejects.toThrow(error);

    expect(mockSetAddressDefaultS).not.toHaveBeenCalled();
    expect(mockSendSuccess).not.toHaveBeenCalled();
  });

  it("should throw service error", async () => {
    const { req, res } = createMocks();
    const error = new Error("Set Default Failed");

    mockSetAddressDefaultS.mockRejectedValue(error);

    await expect(
      setAddressDefaultC(req, res)
    ).rejects.toThrow(error);

    expect(mockSendSuccess).not.toHaveBeenCalled();
  });
});