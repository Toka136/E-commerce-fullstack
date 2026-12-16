import { beforeEach, describe, expect, it, vi } from "vitest";
import { Request, Response, NextFunction } from "express";

// Mocks
const {
  mockSRegister,
  mockSLogin,
  mockSRefreshToken,
} = vi.hoisted(() => ({
  mockSRegister: vi.fn(),
  mockSLogin: vi.fn(),
  mockSRefreshToken: vi.fn(),
}));

vi.mock("../../modules/Auth/Auth.service", () => ({
  S_register: mockSRegister,
  S_login: mockSLogin,
  S_refreshToken: mockSRefreshToken,
}));

import {
  C_register,
  C_login,
  C_logout,
  C_refreshToken,
  C_authMe,
} from "../../modules/Auth/Auth.controller";
const userData = {
  userName: "Toka",
  email: "toka@example.com",
  password: "Password123!",
};

const existingUser = {
  id: "user-123",
  userName: "Toka",
  email: "toka@example.com",
  password: "hashedPassword123",
  verified: true,
  role: "USER",
};

const accessToken = "mock-access-token";
const refreshToken = "mock-refresh-token";

const registerResult = {
  newUser: existingUser,
};

const loginResult = {
  newUser: existingUser,
  accessToken,
  refreshToken,
};

const mockFile = {
  buffer: Buffer.from("fake image"),
  originalname: "profile.jpg",
  mimetype: "image/jpeg",
  size: 1024,
} as Express.Multer.File;

const mockError = new Error("Something went wrong");
const mockRequest = {
  body: userData,
  file: mockFile,
  cookies: {
    refreshToken,
  },
  user: existingUser,
} as unknown as Request;

const mockResponse = {
  status: vi.fn().mockReturnThis(),
  json: vi.fn().mockReturnThis(),
  cookie: vi.fn().mockReturnThis(),
  clearCookie: vi.fn().mockReturnThis(),
} as unknown as Response;

const mockNext = vi.fn() as NextFunction;

beforeEach(() => {
  vi.clearAllMocks();

  mockSRegister.mockResolvedValue(registerResult);
  mockSLogin.mockResolvedValue(loginResult);
  mockSRefreshToken.mockResolvedValue(loginResult);
});
describe("C_register", () => {
  it("should register user successfully", async () => {
    await C_register(mockRequest, mockResponse, mockNext);

    expect(mockSRegister).toHaveBeenCalledWith(
      userData,
      mockFile
    );

    expect(mockResponse.status).toHaveBeenCalledWith(201);

    expect(mockResponse.json).toHaveBeenCalledWith({
      status: "success",
      message: "User Created Successfully",
      data: registerResult,
    });

    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should pass error to next if registration fails", async () => {
    mockSRegister.mockRejectedValue(mockError);

    await C_register(mockRequest, mockResponse, mockNext);

    expect(mockNext).toHaveBeenCalledWith(mockError);

    expect(mockResponse.status).not.toHaveBeenCalled();
    expect(mockResponse.json).not.toHaveBeenCalled();
  });
});
describe("C_login", () => {
  it("should login successfully and set cookies", async () => {
    await C_login(mockRequest, mockResponse, mockNext);

    expect(mockSLogin).toHaveBeenCalledWith(userData);

    expect(mockResponse.cookie).toHaveBeenNthCalledWith(
      1,
      "accessToken",
      accessToken,
      {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      }
    );

    expect(mockResponse.cookie).toHaveBeenNthCalledWith(
      2,
      "refreshToken",
      refreshToken,
      {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      }
    );

    expect(mockResponse.status).toHaveBeenCalledWith(200);

    expect(mockResponse.json).toHaveBeenCalledWith({
      status: "success",
      message: "User Logged In Successfully",
      data: loginResult,
    });

    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should pass error to next if login fails", async () => {
    mockSLogin.mockRejectedValue(mockError);

    await C_login(mockRequest, mockResponse, mockNext);

    expect(mockSLogin).toHaveBeenCalledWith(userData);

    expect(mockNext).toHaveBeenCalledWith(mockError);

    expect(mockResponse.cookie).not.toHaveBeenCalled();
    expect(mockResponse.status).not.toHaveBeenCalled();
    expect(mockResponse.json).not.toHaveBeenCalled();
  });
});
describe("C_logout", () => {
  it("should clear cookies and logout successfully", async () => {
    await C_logout(mockRequest, mockResponse, mockNext);

    expect(mockResponse.clearCookie).toHaveBeenNthCalledWith(
      1,
      "accessToken"
    );

    expect(mockResponse.clearCookie).toHaveBeenNthCalledWith(
      2,
      "refreshToken"
    );

    expect(mockResponse.status).toHaveBeenCalledWith(200);

    expect(mockResponse.json).toHaveBeenCalledWith({
      status: "success",
      message: "User Logged Out Successfully",
    });

    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should pass error to next if logout fails", async () => {
    mockResponse.clearCookie = vi.fn(() => {
      throw mockError;
    }) as any;

    await C_logout(mockRequest, mockResponse, mockNext);

    expect(mockNext).toHaveBeenCalledWith(mockError);

    expect(mockResponse.status).not.toHaveBeenCalled();
    expect(mockResponse.json).not.toHaveBeenCalled();
  });
});
describe("C_refreshToken", () => {
  it("should refresh tokens successfully and set cookies", async () => {
    await C_refreshToken(mockRequest, mockResponse, mockNext);

    expect(mockSRefreshToken).toHaveBeenCalledWith(refreshToken);

    expect(mockResponse.cookie).toHaveBeenNthCalledWith(
      1,
      "accessToken",
      accessToken,
      {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 1 * 24 * 60 * 60 * 1000,
      }
    );

    expect(mockResponse.cookie).toHaveBeenNthCalledWith(
      2,
      "refreshToken",
      refreshToken,
      {
        httpOnly: true,
        secure: true,
        sameSite: "none",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      }
    );

    expect(mockResponse.status).toHaveBeenCalledWith(200);

    expect(mockResponse.json).toHaveBeenCalledWith({
      status: "success",
      message: "token  refreshed Successfully",
      data: loginResult,
    });

    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should pass error to next if refresh token fails", async () => {
    mockSRefreshToken.mockRejectedValue(mockError);

    await C_refreshToken(mockRequest, mockResponse, mockNext);

    expect(mockSRefreshToken).toHaveBeenCalledWith(refreshToken);

    expect(mockNext).toHaveBeenCalledWith(mockError);

    expect(mockResponse.cookie).not.toHaveBeenCalled();
    expect(mockResponse.status).not.toHaveBeenCalled();
    expect(mockResponse.json).not.toHaveBeenCalled();
  });
});