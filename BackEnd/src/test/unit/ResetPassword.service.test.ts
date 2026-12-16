import { beforeEach, describe, expect, it, vi } from "vitest";
import { createResetPasswordToken, resetPasswordS, sendResetPasswordLinkS } from "../../modules/ResetPassword/resetPassword.service";
import crypto from "crypto";


const {
  mockFindUser,
  mockUpdatePassword,
  mockCreateResetPassword,
  mockDeletePasswordResetToken,
  mockFindVerificationToken,
  mockSendEmail,
  mockGenSalt,
  mockHash,
  mockResetPasswordTransaction
} = vi.hoisted(() => ({
  mockFindUser: vi.fn(),
  mockUpdatePassword: vi.fn(),
  mockCreateResetPassword: vi.fn(),
  mockDeletePasswordResetToken: vi.fn(),
  mockFindVerificationToken: vi.fn(),
  mockSendEmail: vi.fn(),
  mockGenSalt: vi.fn(),
  mockHash: vi.fn(),
  mockResetPasswordTransaction: vi.fn(),
}));
vi.mock("../../modules/Auth/Auth.repo", () => ({
  findUser: mockFindUser,
}));

vi.mock("../../modules/Profile/profile.repo", () => ({
  updatePassword: mockUpdatePassword,
}));

vi.mock("../../modules/ResetPassword/resetPasswoed.repo", () => ({
  createResetPassword: mockCreateResetPassword,
  deletePasswordResetToken: mockDeletePasswordResetToken,
  findVerificationToken: mockFindVerificationToken,
  resetPasswordTransaction: mockResetPasswordTransaction,
}));

vi.mock("../../utils/sendEmail", () => ({
  SendEmailS: mockSendEmail,
}));

vi.mock("bcrypt", () => ({
  default: {
    genSalt: mockGenSalt,
    hash: mockHash,
  },
}));
const user = {
  id: "user-123",
  email: "toka@example.com",
};

const mockToken = {
  id: "token-123",
  userId: "user-123",
  tokenHash: "hashed-token",
  expiresAt: new Date(Date.now() + 15 * 60 * 1000),
};

const mockSalt = "mockSalt";
const hashedPassword = "hashedPassword123";
const newPassword = "NewPassword123!";
const mockError = new Error("Something went wrong");
beforeEach(() => {
  vi.clearAllMocks();

  mockFindUser.mockResolvedValue(user);
  mockCreateResetPassword.mockResolvedValue(undefined);
  mockSendEmail.mockResolvedValue(undefined);

  mockFindVerificationToken.mockResolvedValue(mockToken);
  mockUpdatePassword.mockResolvedValue(undefined);
  mockDeletePasswordResetToken.mockResolvedValue(mockToken);

  mockGenSalt.mockResolvedValue(mockSalt);
  mockHash.mockResolvedValue(hashedPassword);
});
describe("createResetPasswordToken", () => {
  it("should create reset password token successfully", async () => {
   const result= await createResetPasswordToken(user.id)
   const hashedResult=crypto.createHash('sha256').update(result).digest('hex')
   expect(mockCreateResetPassword).toHaveBeenCalledWith(user.id,hashedResult)
   expect(result).toEqual(expect.any(String))
   expect(mockCreateResetPassword).toHaveBeenCalledOnce();
    
  });
  it("should throw error if createResetPassword fails", async () => {
  mockCreateResetPassword.mockRejectedValue(mockError);

  await expect(
    createResetPasswordToken(user.id)
  ).rejects.toThrow(mockError);

  expect(mockCreateResetPassword).toHaveBeenCalledOnce();
});
});
describe("sendResetPasswordLinkS", () => {
  it("should send reset password link successfully", async () => {
    process.env.FRONTEND_URL = "http://localhost:3000";

    const result = await sendResetPasswordLinkS(user.email);

    expect(mockFindUser).toHaveBeenCalledWith(user.email);

    expect(mockCreateResetPassword).toHaveBeenCalledOnce();

    expect(mockSendEmail).toHaveBeenCalledWith(
      user.email,
      "Reset Password",
      expect.stringContaining(result)
    );

    expect(result).toEqual(expect.any(String));
  });
  it("should throw error if user does not exist", async () => {
  mockFindUser.mockResolvedValue(null);

  await expect(
    sendResetPasswordLinkS(user.email)
  ).rejects.toThrow("User Not Found");

  expect(mockFindUser).toHaveBeenCalledWith(user.email);
  expect(mockCreateResetPassword).not.toHaveBeenCalled();
  expect(mockSendEmail).not.toHaveBeenCalled();
});
it("should throw error if createResetPassword fails", async () => {
  mockCreateResetPassword.mockRejectedValue(mockError);

  await expect(
    sendResetPasswordLinkS(user.email)
  ).rejects.toThrow(mockError);

  expect(mockSendEmail).not.toHaveBeenCalled();
});
it("should throw error if sending email fails", async () => {
  mockSendEmail.mockRejectedValue(mockError);

  await expect(
    sendResetPasswordLinkS(user.email)
  ).rejects.toThrow(mockError);

  expect(mockSendEmail).toHaveBeenCalledOnce();
});
});
describe("resetPasswordS", () => {
  it("should throw error if token does not exist", async () => {
    mockFindVerificationToken.mockResolvedValue(null);

    await expect(
      resetPasswordS("invalid-token", newPassword)
    ).rejects.toThrow("Invalid token");

    expect(mockFindVerificationToken).toHaveBeenCalledOnce();
    expect(mockGenSalt).not.toHaveBeenCalled();
    expect(mockResetPasswordTransaction).not.toHaveBeenCalled();
  });

  it("should throw error if token is expired", async () => {
    mockFindVerificationToken.mockResolvedValue({
      ...mockToken,
      expiresAt: new Date(Date.now() - 1000),
    });

    await expect(
      resetPasswordS("expired-token", newPassword)
    ).rejects.toThrow("Token Expired");

    expect(mockGenSalt).not.toHaveBeenCalled();
    expect(mockResetPasswordTransaction).not.toHaveBeenCalled();
  });

  it("should reset password successfully", async () => {
    const result = await resetPasswordS("raw-token", newPassword);

    expect(mockFindVerificationToken).toHaveBeenCalledOnce();
    expect(mockGenSalt).toHaveBeenCalledWith(10);

    expect(mockHash).toHaveBeenCalledWith(
      newPassword,
      mockSalt
    );

    expect(mockResetPasswordTransaction).toHaveBeenCalledWith(
      mockToken.userId.toString(),
      hashedPassword,
      mockToken.id
    );

    expect(result).toBeUndefined();
  });

  it("should throw error if findVerificationToken fails", async () => {
    mockFindVerificationToken.mockRejectedValue(mockError);

    await expect(
      resetPasswordS("raw-token", newPassword)
    ).rejects.toThrow(mockError);

    expect(mockGenSalt).not.toHaveBeenCalled();
    expect(mockResetPasswordTransaction).not.toHaveBeenCalled();
  });

  it("should throw error if genSalt fails", async () => {
    mockGenSalt.mockRejectedValue(mockError);

    await expect(
      resetPasswordS("raw-token", newPassword)
    ).rejects.toThrow(mockError);

    expect(mockHash).not.toHaveBeenCalled();
    expect(mockResetPasswordTransaction).not.toHaveBeenCalled();
  });

  it("should throw error if bcrypt hash fails", async () => {
    mockHash.mockRejectedValue(mockError);

    await expect(
      resetPasswordS("raw-token", newPassword)
    ).rejects.toThrow(mockError);

    expect(mockResetPasswordTransaction).not.toHaveBeenCalled();
  });

  it("should throw error if resetPasswordTransaction fails", async () => {
    mockResetPasswordTransaction.mockRejectedValue(mockError);

    await expect(
      resetPasswordS("raw-token", newPassword)
    ).rejects.toThrow(mockError);

    expect(mockResetPasswordTransaction).toHaveBeenCalledWith(
      mockToken.userId.toString(),
      hashedPassword,
      mockToken.id
    );
  });
});