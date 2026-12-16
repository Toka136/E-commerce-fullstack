import { beforeEach, describe, expect, it, vi } from "vitest";
import crypto from "crypto";

// ==================== Mocks ====================

const {
  mockCreateEmailVerification,
  mockFindVerificationToken,
  mockVerifyUser,
} = vi.hoisted(() => ({
  mockCreateEmailVerification: vi.fn(),
  mockFindVerificationToken: vi.fn(),
  mockVerifyUser: vi.fn(),
}));

vi.mock("../../modules/EmailVerification/emailVerification.repo", () => ({
  createEmailVerification: mockCreateEmailVerification,
  findVerificationToken: mockFindVerificationToken,
}));

vi.mock("../../modules/Profile/profile.repo", () => ({
  verifyUser: mockVerifyUser,
}));

import {
  createEmailVerificationS,
  verifyEmailS,
} from "../../modules/EmailVerification/emailVerification.service";

// ==================== Test Data ====================

const userId = "user-123";
const rawToken = "raw-token-123";

const tokenHash = crypto
  .createHash("sha256")
  .update(rawToken)
  .digest("hex");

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
// createEmailVerificationS
// ======================================================

describe("createEmailVerificationS", () => {
  it("should generate token, hash it and save it", async () => {
    mockCreateEmailVerification.mockResolvedValue(verificationData);

    const result = await createEmailVerificationS(userId);

    // Check returned raw token
    expect(result).toEqual(expect.any(String));
    expect(result).toHaveLength(64);

    // Check that repository was called once
    expect(mockCreateEmailVerification).toHaveBeenCalledOnce();

    // Check userId and hashed token
    const [calledUserId, calledHash] =
      mockCreateEmailVerification.mock.calls[0]!;

    expect(calledUserId).toBe(userId);

    expect(calledHash).toBe(
      crypto.createHash("sha256").update(result).digest("hex")
    );

    // Ensure raw token is not saved
    expect(calledHash).not.toBe(result);
  });

  it("should throw an error if repository fails", async () => {
    const error = new Error("Database Error");

    mockCreateEmailVerification.mockRejectedValue(error);

    await expect(
      createEmailVerificationS(userId)
    ).rejects.toBe(error);
  });
});

// ======================================================
// verifyEmailS
// ======================================================

describe("verifyEmailS", () => {
  it("should verify user successfully with valid token", async () => {
    mockFindVerificationToken.mockResolvedValue(verificationData);
    mockVerifyUser.mockResolvedValue({ id: userId });

    await verifyEmailS(rawToken);

    // Check token hashing
    expect(mockFindVerificationToken).toHaveBeenCalledWith(tokenHash);

    // Check user verification
    expect(mockVerifyUser).toHaveBeenCalledWith(userId);
    expect(mockVerifyUser).toHaveBeenCalledOnce();
  });

  it("should throw 400 if token does not exist", async () => {
    mockFindVerificationToken.mockResolvedValue(null);

    await expect(
      verifyEmailS(rawToken)
    ).rejects.toMatchObject({
      message: "Invalid token",
      statusCode: 400,
    });

    expect(mockVerifyUser).not.toHaveBeenCalled();
  });

  it("should throw 400 if token has expired", async () => {
    mockFindVerificationToken.mockResolvedValue({
      ...verificationData,
      expiresAt: new Date(Date.now() - 1000),
    });

    await expect(
      verifyEmailS(rawToken)
    ).rejects.toMatchObject({
      message: "Token Expired",
      statusCode: 400,
    });

    expect(mockVerifyUser).not.toHaveBeenCalled();
  });

  it("should accept token that has not expired", async () => {
    mockFindVerificationToken.mockResolvedValue({
      ...verificationData,
      expiresAt: new Date(Date.now() + 1000),
    });

    mockVerifyUser.mockResolvedValue({ id: userId });

    await verifyEmailS(rawToken);

    expect(mockVerifyUser).toHaveBeenCalledWith(userId);
  });

  it("should throw an error if findVerificationToken fails", async () => {
    const error = new Error("Database Error");

    mockFindVerificationToken.mockRejectedValue(error);

    await expect(
      verifyEmailS(rawToken)
    ).rejects.toBe(error);

    expect(mockVerifyUser).not.toHaveBeenCalled();
  });

  it("should throw an error if verifyUser fails", async () => {
    const error = new Error("Database Error");

    mockFindVerificationToken.mockResolvedValue(verificationData);
    mockVerifyUser.mockRejectedValue(error);

    await expect(
      verifyEmailS(rawToken)
    ).rejects.toBe(error);
  });
});