import { beforeEach, describe, expect, it, vi } from "vitest";
import { Request, Response, NextFunction } from "express";

// ==================== Mocks ====================

const { mockVerifyEmailS } = vi.hoisted(() => ({
  mockVerifyEmailS: vi.fn(),
}));

vi.mock("../../modules/EmailVerification/emailVerification.service", () => ({
  verifyEmailS: mockVerifyEmailS,
}));

import { veifyEmailC } from "../../modules/EmailVerification/emailVerification.controller";

// ==================== Test Data ====================

const rawToken = "raw-token-123";

// ==================== Mock Request & Response ====================

const mockRequest = {
  body: {
    token: rawToken,
  },
} as Request;

const mockResponse = {
  status: vi.fn().mockReturnThis(),
  json: vi.fn().mockReturnThis(),
} as unknown as Response;

const mockNext = vi.fn() as NextFunction;

// ==================== Reset Mocks ====================

beforeEach(() => {
  vi.clearAllMocks();
});

// ======================================================
// veifyEmailC
// ======================================================

describe("veifyEmailC", () => {
  it("should verify user and return success response", async () => {
    mockVerifyEmailS.mockResolvedValue(undefined);

    await veifyEmailC(mockRequest, mockResponse, mockNext);

    expect(mockVerifyEmailS).toHaveBeenCalledWith(rawToken);
    expect(mockVerifyEmailS).toHaveBeenCalledOnce();

    expect(mockResponse.status).toHaveBeenCalledWith(200);

    expect(mockResponse.json).toHaveBeenCalledWith({
      status: "success",
      message: "User Verified Successfully",
    });

    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should pass error to next if verification fails", async () => {
    const error = new Error("Invalid token");

    mockVerifyEmailS.mockRejectedValue(error);

    await veifyEmailC(mockRequest, mockResponse, mockNext);

    expect(mockVerifyEmailS).toHaveBeenCalledWith(rawToken);

    expect(mockNext).toHaveBeenCalledWith(error);

    expect(mockResponse.status).not.toHaveBeenCalled();
    expect(mockResponse.json).not.toHaveBeenCalled();
  });
});
