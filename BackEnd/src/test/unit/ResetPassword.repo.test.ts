import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  createResetPassword,
  findVerificationToken,
  resetPasswordTransaction,
} from "../../modules/ResetPassword/resetPasswoed.repo";

const {
  mockCreate,
  mockFindUnique,
  mockTransaction,
  mockUserUpdate,
  mockDelete,
} = vi.hoisted(() => ({
  mockCreate: vi.fn(),
  mockFindUnique: vi.fn(),
  mockTransaction: vi.fn(),
  mockUserUpdate: vi.fn(),
  mockDelete: vi.fn(),
}));

vi.mock("../../config/prisma", () => ({
  prisma: {
    resetPassword: {
      create: mockCreate,
      findUnique: mockFindUnique,
    },
    $transaction: mockTransaction,
  },
}));

const mockToken = {
  id: "token-123",
  userId: "user-123",
  tokenHash: "hashed-token",
  expiresAt: new Date(Date.now() + 15 * 60 * 1000),
};

const mockError = new Error("Database error");

beforeEach(() => {
  vi.clearAllMocks();
});

describe("createResetPassword", () => {
  it("should create a password reset token", async () => {
    mockCreate.mockResolvedValue(mockToken);

    const beforeCall = Date.now();
    const result = await createResetPassword("user-123", "hashed-token");
    const afterCall = Date.now();

    expect(mockCreate).toHaveBeenCalledWith({
      data: {
        userId: "user-123",
        tokenHash: "hashed-token",
        expiresAt: expect.any(Date),
      },
    });

    const expiresAt = mockCreate.mock.calls[0]![0].data.expiresAt;

    expect(expiresAt.getTime()).toBeGreaterThanOrEqual(
      beforeCall + 15 * 60 * 1000
    );
    expect(expiresAt.getTime()).toBeLessThanOrEqual(
      afterCall + 15 * 60 * 1000
    );

    expect(result).toEqual(mockToken);
  });

  it("should throw an error if Prisma create fails", async () => {
    mockCreate.mockRejectedValue(mockError);

    await expect(
      createResetPassword("user-123", "hashed-token")
    ).rejects.toThrow(mockError);

    expect(mockCreate).toHaveBeenCalledTimes(1);
  });
});

describe("findVerificationToken", () => {
  it("should return the token if it exists", async () => {
    mockFindUnique.mockResolvedValue(mockToken);

    const result = await findVerificationToken("hashed-token");

    expect(mockFindUnique).toHaveBeenCalledWith({
      where: { tokenHash: "hashed-token" },
    });

    expect(result).toEqual(mockToken);
  });

  it("should return null if the token does not exist", async () => {
    mockFindUnique.mockResolvedValue(null);

    const result = await findVerificationToken("invalid-token");

    expect(mockFindUnique).toHaveBeenCalledWith({
      where: { tokenHash: "invalid-token" },
    });

    expect(result).toBeNull();
  });

  it("should throw an error if Prisma findUnique fails", async () => {
    mockFindUnique.mockRejectedValue(mockError);

    await expect(
      findVerificationToken("hashed-token")
    ).rejects.toThrow(mockError);
  });
});

describe("resetPasswordTransaction", () => {
  it("should update password and delete reset token successfully", async () => {
    mockTransaction.mockImplementation(async (callback) => {
      return await callback({
        user: {
          update: mockUserUpdate,
        },
        resetPassword: {
          delete: mockDelete,
        },
      });
    });

    mockUserUpdate.mockResolvedValue({ id: "user-123" });
    mockDelete.mockResolvedValue(mockToken);

    const result = await resetPasswordTransaction(
      "user-123",
      "hashed-new-password",
      "token-123"
    );

    expect(mockTransaction).toHaveBeenCalledOnce();

    expect(mockUserUpdate).toHaveBeenCalledWith({
      where: { id: "user-123" },
      data: { password: "hashed-new-password" },
    });

    expect(mockDelete).toHaveBeenCalledWith({
      where: { id: "token-123" },
    });

    expect(result).toBeUndefined();
  });

  it("should throw an error if transaction fails", async () => {
    mockTransaction.mockRejectedValue(mockError);

    await expect(
      resetPasswordTransaction(
        "user-123",
        "hashed-new-password",
        "token-123"
      )
    ).rejects.toThrow(mockError);
  });

  it("should not delete token if updating password fails", async () => {
    mockTransaction.mockImplementation(async (callback) => {
      return await callback({
        user: {
          update: mockUserUpdate,
        },
        resetPassword: {
          delete: mockDelete,
        },
      });
    });

    mockUserUpdate.mockRejectedValue(mockError);

    await expect(
      resetPasswordTransaction(
        "user-123",
        "hashed-new-password",
        "token-123"
      )
    ).rejects.toThrow(mockError);

    expect(mockDelete).not.toHaveBeenCalled();
  });

  it("should throw an error if deleting reset token fails", async () => {
    mockTransaction.mockImplementation(async (callback) => {
      return await callback({
        user: {
          update: mockUserUpdate,
        },
        resetPassword: {
          delete: mockDelete,
        },
      });
    });

    mockUserUpdate.mockResolvedValue({ id: "user-123" });
    mockDelete.mockRejectedValue(mockError);

    await expect(
      resetPasswordTransaction(
        "user-123",
        "hashed-new-password",
        "token-123"
      )
    ).rejects.toThrow(mockError);

    expect(mockUserUpdate).toHaveBeenCalledOnce();
    expect(mockDelete).toHaveBeenCalledOnce();
  });
});