import { beforeEach, describe, expect, it, vi } from "vitest";

// ==================== Mocks ====================

const {
  mockUpsert,
  mockFindUnique,
} = vi.hoisted(() => ({
  mockUpsert: vi.fn(),
  mockFindUnique: vi.fn(),
}));

vi.mock("../../config/prisma", () => ({
  prisma: {
    emailVerification: {
      upsert: mockUpsert,
      findUnique: mockFindUnique,
    },
  },
}));

import {
  createEmailVerification,
  findVerificationToken,
} from "../../modules/EmailVerification/emailVerification.repo";

// ==================== Test Data ====================

const userId = "user-123";
const tokenHash = "hashed-token-123";

const verificationData = {
  id: "verification-123",
  userId,
  tokenHash,
  expiresAt: new Date(Date.now() + 15 * 60 * 1000),
};

// ==================== Reset Mocks ====================

beforeEach(() => {
  vi.clearAllMocks();
});

// ======================================================
// createEmailVerification
// ======================================================

describe("createEmailVerification", () => {
  it("should create a new email verification record", async () => {
    mockUpsert.mockResolvedValue(verificationData);

    const beforeCall = Date.now();

    const result = await createEmailVerification(userId, tokenHash);

    const afterCall = Date.now();

    expect(mockUpsert).toHaveBeenCalledOnce();

    const callArgs = mockUpsert.mock.calls[0]![0];

    expect(callArgs.where).toEqual({
      userId,
    });

    expect(callArgs.create).toMatchObject({
      userId,
      tokenHash,
    });

    expect(callArgs.create.expiresAt.getTime()).toBeGreaterThanOrEqual(
      beforeCall + 15 * 60 * 1000
    );

    expect(callArgs.create.expiresAt.getTime()).toBeLessThanOrEqual(
      afterCall + 15 * 60 * 1000
    );

    expect(callArgs.update).toEqual({
      tokenHash,
      expiresAt: callArgs.create.expiresAt,
    });

    expect(result).toEqual(verificationData);
  });

  it("should update existing verification record using upsert", async () => {
  const updatedVerification = {
    ...verificationData,
    tokenHash: "new-hashed-token",
  };

  mockUpsert.mockResolvedValue(updatedVerification);

  const beforeCall = Date.now();

  const result = await createEmailVerification(
    userId,
    "new-hashed-token"
  );

  const afterCall = Date.now();

  const callArgs = mockUpsert.mock.calls[0]![0];

  expect(callArgs.where).toEqual({
    userId,
  });

  expect(callArgs.update).toMatchObject({
    tokenHash: "new-hashed-token",
  });

  expect(callArgs.create).toMatchObject({
    userId,
    tokenHash: "new-hashed-token",
  });

  // Check expiration in update
  expect(callArgs.update.expiresAt.getTime()).toBeGreaterThanOrEqual(
    beforeCall + 15 * 60 * 1000
  );

  expect(callArgs.update.expiresAt.getTime()).toBeLessThanOrEqual(
    afterCall + 15 * 60 * 1000
  );

  // Check expiration in create
  expect(callArgs.create.expiresAt).toEqual(
    callArgs.update.expiresAt
  );

  expect(result).toEqual(updatedVerification);
});

  it("should throw an error if Prisma upsert fails", async () => {
    const error = new Error("Database Error");

    mockUpsert.mockRejectedValue(error);

    await expect(
      createEmailVerification(userId, tokenHash)
    ).rejects.toThrow("Database Error");
  });
});

// ======================================================
// findVerificationToken
// ======================================================

describe("findVerificationToken", () => {
  it("should return verification record by tokenHash", async () => {
    mockFindUnique.mockResolvedValue(verificationData);

    const result = await findVerificationToken(tokenHash);

    expect(mockFindUnique).toHaveBeenCalledWith({
      where: {
        tokenHash,
      },
    });

    expect(result).toEqual(verificationData);
  });

  it("should return null if verification token does not exist", async () => {
    mockFindUnique.mockResolvedValue(null);

    const result = await findVerificationToken(tokenHash);

    expect(result).toBeNull();
  });

  it("should throw an error if Prisma findUnique fails", async () => {
    const error = new Error("Database Error");

    mockFindUnique.mockRejectedValue(error);

    await expect(
      findVerificationToken(tokenHash)
    ).rejects.toThrow("Database Error");
  });
});
