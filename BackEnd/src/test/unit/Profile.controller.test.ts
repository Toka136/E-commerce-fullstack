import { beforeEach, describe, expect, it, vi } from "vitest";
import { Request, Response, NextFunction } from "express";

import {
  getUserProfileC,
  updateProfileC,
} from "../../modules/Profile/profile.controller";

const {
  mockGetUserProfileS,
  mockUpdateUserProfileS,
} = vi.hoisted(() => ({
  mockGetUserProfileS: vi.fn(),
  mockUpdateUserProfileS: vi.fn(),
}));

vi.mock("../../modules/Profile/profile.service", () => ({
  getUserProfileS: mockGetUserProfileS,
  updateUserProfileS: mockUpdateUserProfileS,
}));

const mockUser = {
  id: "user-123",
  email: "test@example.com",
  userName: "Toka",
};

const mockProfile = {
  userName: "New Name",
};

const mockResult = {
  id: "user-123",
  userName: "New Name",
  email: "test@example.com",
};

const mockFile = {
  buffer: Buffer.from("test image"),
  filename: "profile.jpg",
} as Express.Multer.File;

const mockError = new Error("Something went wrong");

const mockRequest = {
  user: mockUser,
  body: mockProfile,
  file: mockFile,
} as unknown as Request;

const mockStatus = vi.fn().mockReturnThis();
const mockJson = vi.fn();

const mockResponse = {
  status: mockStatus,
  json: mockJson,
} as unknown as Response;

const mockNext = vi.fn() as NextFunction;

beforeEach(() => {
  vi.clearAllMocks();

  mockGetUserProfileS.mockResolvedValue(mockResult);
  mockUpdateUserProfileS.mockResolvedValue(mockResult);
});

// =====================================
// getUserProfileC
// =====================================

describe("getUserProfileC", () => {
  it("should get user profile successfully", async () => {
    await getUserProfileC(mockRequest, mockResponse, mockNext);

    expect(mockGetUserProfileS).toHaveBeenCalledWith(mockUser.id);
    expect(mockGetUserProfileS).toHaveBeenCalledOnce();

    expect(mockStatus).toHaveBeenCalledWith(200);

    expect(mockJson).toHaveBeenCalledWith({
      status: "success",
      message: "User Found Successfully",
      data: mockResult,
    });

    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should throw error if user is not logged in", async () => {
    const request = {
      ...mockRequest,
      user: undefined,
    } as unknown as Request;

    await expect(
      getUserProfileC(request, mockResponse, mockNext)
    ).rejects.toThrow("You are not logged in");

    expect(mockGetUserProfileS).not.toHaveBeenCalled();
    expect(mockStatus).not.toHaveBeenCalled();
    expect(mockJson).not.toHaveBeenCalled();
  });

  it("should throw error if getting user profile fails", async () => {
    mockGetUserProfileS.mockRejectedValue(mockError);

    await expect(
      getUserProfileC(mockRequest, mockResponse, mockNext)
    ).rejects.toThrow(mockError);

    expect(mockGetUserProfileS).toHaveBeenCalledWith(mockUser.id);
    expect(mockStatus).not.toHaveBeenCalled();
    expect(mockJson).not.toHaveBeenCalled();
  });
});

// =====================================
// updateProfileC
// =====================================

describe("updateProfileC", () => {
  it("should update user profile successfully", async () => {
    await updateProfileC(mockRequest, mockResponse, mockNext);

    expect(mockUpdateUserProfileS).toHaveBeenCalledWith(
      mockUser.id,
      mockProfile,
      mockFile
    );

    expect(mockUpdateUserProfileS).toHaveBeenCalledOnce();

    expect(mockStatus).toHaveBeenCalledWith(200);

    expect(mockJson).toHaveBeenCalledWith({
      status: "success",
      message: "User Updated Successfully",
      data: mockResult,
    });

    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should throw error if user is not logged in", async () => {
    const request = {
      ...mockRequest,
      user: undefined,
    } as unknown as Request;

    await expect(
      updateProfileC(request, mockResponse, mockNext)
    ).rejects.toThrow("You are not logged in");

    expect(mockUpdateUserProfileS).not.toHaveBeenCalled();
    expect(mockStatus).not.toHaveBeenCalled();
    expect(mockJson).not.toHaveBeenCalled();
  });

  it("should throw error if updating user profile fails", async () => {
    mockUpdateUserProfileS.mockRejectedValue(mockError);

    await expect(
      updateProfileC(mockRequest, mockResponse, mockNext)
    ).rejects.toThrow(mockError);

    expect(mockUpdateUserProfileS).toHaveBeenCalledWith(
      mockUser.id,
      mockProfile,
      mockFile
    );

    expect(mockStatus).not.toHaveBeenCalled();
    expect(mockJson).not.toHaveBeenCalled();
  });
});