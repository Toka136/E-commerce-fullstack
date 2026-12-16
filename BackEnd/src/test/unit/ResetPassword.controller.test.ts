import { beforeEach, describe, expect, it, vi } from "vitest";
import { Request, Response, NextFunction } from "express";

import {
  sendResetPasswordLinkC,
  resetPasswordC,
} from "../../modules/ResetPassword/resetPassword.controller";

const {
  mockSendResetPasswordLinkS,
  mockResetPasswordS,
} = vi.hoisted(() => ({
  mockSendResetPasswordLinkS: vi.fn(),
  mockResetPasswordS: vi.fn(),
}));

vi.mock("../../modules/ResetPassword/resetPassword.service", () => ({
  sendResetPasswordLinkS: mockSendResetPasswordLinkS,
  resetPasswordS: mockResetPasswordS,
}));

const mockRequest = {
  body: {
    email: "test@example.com",
    token: "reset-token",
    password: "NewPassword123",
  },
} as Request;

const mockStatus = vi.fn().mockReturnThis();
const mockJson = vi.fn();

const mockResponse = {
  status: mockStatus,
  json: mockJson,
} as unknown as Response;

const mockNext = vi.fn() as NextFunction;

const mockError = new Error("Something went wrong");

beforeEach(() => {
  vi.clearAllMocks();

  mockSendResetPasswordLinkS.mockResolvedValue(undefined);
  mockResetPasswordS.mockResolvedValue(undefined);
});

// =====================================
// sendResetPasswordLinkC
// =====================================

describe("sendResetPasswordLinkC", () => {
  it("should send reset password link successfully", async () => {
    await sendResetPasswordLinkC(mockRequest, mockResponse, mockNext);

    expect(mockSendResetPasswordLinkS).toHaveBeenCalledWith(
      "test@example.com"
    );

    expect(mockSendResetPasswordLinkS).toHaveBeenCalledOnce();

    expect(mockStatus).toHaveBeenCalledWith(200);

    expect(mockJson).toHaveBeenCalledWith({
      status: "success",
      message: "Reset Password Link Sent Successfully",
    });

    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should call next with error if sending reset password link fails", async () => {
    mockSendResetPasswordLinkS.mockRejectedValue(mockError);

    await sendResetPasswordLinkC(mockRequest, mockResponse, mockNext);

    expect(mockSendResetPasswordLinkS).toHaveBeenCalledWith(
      "test@example.com"
    );

    expect(mockNext).toHaveBeenCalledWith(mockError);

    expect(mockStatus).not.toHaveBeenCalled();
    expect(mockJson).not.toHaveBeenCalled();
  });
});

// =====================================
// resetPasswordC
// =====================================

describe("resetPasswordC", () => {
  it("should reset password successfully", async () => {
    await resetPasswordC(mockRequest, mockResponse, mockNext);

    expect(mockResetPasswordS).toHaveBeenCalledWith(
      "reset-token",
      "NewPassword123"
    );

    expect(mockResetPasswordS).toHaveBeenCalledOnce();

    expect(mockStatus).toHaveBeenCalledWith(200);

    expect(mockJson).toHaveBeenCalledWith({
      status: "success",
      message: "Password Reset Successfully",
    });

    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should call next with error if resetting password fails", async () => {
    mockResetPasswordS.mockRejectedValue(mockError);

    await resetPasswordC(mockRequest, mockResponse, mockNext);

    expect(mockResetPasswordS).toHaveBeenCalledWith(
      "reset-token",
      "NewPassword123"
    );

    expect(mockNext).toHaveBeenCalledWith(mockError);

    expect(mockStatus).not.toHaveBeenCalled();
    expect(mockJson).not.toHaveBeenCalled();
  });
});