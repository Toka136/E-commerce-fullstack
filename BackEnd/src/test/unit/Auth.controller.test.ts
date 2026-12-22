import { beforeEach, describe, expect, it, vi } from "vitest";
import { Request, Response } from "express";

const {
  mockSRegister,
  mockSLogin,
  mockSRefreshToken,
  mockSetAuthCookies,
  mockSendSuccess,
} = vi.hoisted(() => ({
  mockSRegister: vi.fn(),
  mockSLogin: vi.fn(),
  mockSRefreshToken: vi.fn(),
  mockSetAuthCookies: vi.fn(),
  mockSendSuccess: vi.fn(),
}));

vi.mock("../../modules/Auth/Auth.service", () => ({
  S_register: mockSRegister,
  S_login: mockSLogin,
  S_refreshToken: mockSRefreshToken,
}));

vi.mock("../../modules/Auth/utils/authCookies", () => ({
  setAuthCookies: mockSetAuthCookies,
}));

vi.mock("../../modules/Address/utils/requestHelpers", () => ({
  sendSuccess: mockSendSuccess,
}));

import {
  C_register,
  C_login,
  C_logout,
  C_refreshToken,
  C_authMe,
} from "../../modules/Auth/Auth.controller";

// Test Data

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

// Create mocks

const createMocks = (
  body = userData,
  file = mockFile,
  user?: typeof existingUser,
  cookies: { refreshToken?: string } = { refreshToken }
) => {
  const req = {
    body,
    file,
    ...(user ? { user } : {}),
    cookies,
  } as unknown as Request;

  const mockClearCookie = vi.fn().mockReturnThis();

  const res = {
    clearCookie: mockClearCookie,
  } as unknown as Response;

  return { req, res, mockClearCookie };
};

beforeEach(() => {
  vi.resetAllMocks();

  mockSRegister.mockResolvedValue(registerResult);
  mockSLogin.mockResolvedValue(loginResult);
  mockSRefreshToken.mockResolvedValue(loginResult);
});

// =====================================
// C_register
// =====================================

describe("C_register", () => {
  it("should register user successfully", async () => {
    const { req, res } = createMocks();

    await C_register(req, res);

    expect(mockSRegister).toHaveBeenCalledWith(
      userData,
      mockFile
    );

    expect(mockSendSuccess).toHaveBeenCalledWith(
      res,
      "User Created Successfully",
      registerResult,
      201
    );
  });

  it("should throw error if registration fails", async () => {
    const { req, res } = createMocks();

    mockSRegister.mockRejectedValue(mockError);

    await expect(
      C_register(req, res)
    ).rejects.toThrow(mockError);

    expect(mockSendSuccess).not.toHaveBeenCalled();
  });
});

// =====================================
// C_login
// =====================================

describe("C_login", () => {
  it("should login successfully and set cookies", async () => {
    const { req, res } = createMocks();

    await C_login(req, res);

    expect(mockSLogin).toHaveBeenCalledWith(userData);

    expect(mockSetAuthCookies).toHaveBeenCalledWith(
      res,
      loginResult
    );

    expect(mockSendSuccess).toHaveBeenCalledWith(
      res,
      "User Logged In Successfully",
      loginResult
    );
  });

  it("should throw error if login fails", async () => {
    const { req, res } = createMocks();

    mockSLogin.mockRejectedValue(mockError);

    await expect(
      C_login(req, res)
    ).rejects.toThrow(mockError);

    expect(mockSetAuthCookies).not.toHaveBeenCalled();
    expect(mockSendSuccess).not.toHaveBeenCalled();
  });

  it("should throw error if setting cookies fails", async () => {
    const { req, res } = createMocks();

    mockSetAuthCookies.mockImplementation(() => {
      throw mockError;
    });

    await expect(
      C_login(req, res)
    ).rejects.toThrow(mockError);

    expect(mockSLogin).toHaveBeenCalled();
    expect(mockSendSuccess).not.toHaveBeenCalled();
  });
});

// =====================================
// C_logout
// =====================================

describe("C_logout", () => {
  it("should clear cookies and logout successfully", async () => {
    const { req, res, mockClearCookie } = createMocks();

    await C_logout(req, res);

    expect(mockClearCookie).toHaveBeenNthCalledWith(
      1,
      "accessToken"
    );

    expect(mockClearCookie).toHaveBeenNthCalledWith(
      2,
      "refreshToken"
    );

    expect(mockSendSuccess).toHaveBeenCalledWith(
      res,
      "User Logged Out Successfully"
    );
  });

  it("should throw error if clearing cookie fails", async () => {
    const { req, res, mockClearCookie } = createMocks();

    mockClearCookie.mockImplementation(() => {
      throw mockError;
    });

    await expect(
      C_logout(req, res)
    ).rejects.toThrow(mockError);

    expect(mockSendSuccess).not.toHaveBeenCalled();
  });
});

// =====================================
// C_refreshToken
// =====================================

describe("C_refreshToken", () => {
  it("should refresh tokens successfully and set cookies", async () => {
    const { req, res } = createMocks();

    await C_refreshToken(req, res);

    expect(mockSRefreshToken).toHaveBeenCalledWith(
      refreshToken
    );

    expect(mockSetAuthCookies).toHaveBeenCalledWith(
      res,
      loginResult
    );

    expect(mockSendSuccess).toHaveBeenCalledWith(
      res,
      "token  refreshed Successfully",
      loginResult
    );
  });

  it("should throw error if refresh token fails", async () => {
    const { req, res } = createMocks();

    mockSRefreshToken.mockRejectedValue(mockError);

    await expect(
      C_refreshToken(req, res)
    ).rejects.toThrow(mockError);

    expect(mockSetAuthCookies).not.toHaveBeenCalled();
    expect(mockSendSuccess).not.toHaveBeenCalled();
  });

  it("should throw error if refresh token cookie is missing", async () => {
    const { req, res } = createMocks(
      userData,
      mockFile,
      existingUser,
      {}
    );

    mockSRefreshToken.mockRejectedValue(
      new Error("Refresh Token Not Found")
    );

    await expect(
      C_refreshToken(req, res)
    ).rejects.toThrow("Refresh Token Not Found");

    expect(mockSRefreshToken).toHaveBeenCalledWith(undefined);
    expect(mockSetAuthCookies).not.toHaveBeenCalled();
    expect(mockSendSuccess).not.toHaveBeenCalled();
  });

  it("should throw error if setting cookies fails", async () => {
    const { req, res } = createMocks();

    mockSetAuthCookies.mockImplementation(() => {
      throw mockError;
    });

    await expect(
      C_refreshToken(req, res)
    ).rejects.toThrow(mockError);

    expect(mockSendSuccess).not.toHaveBeenCalled();
  });
});

// =====================================
// C_authMe
// =====================================

describe("C_authMe", () => {
  it("should return authenticated user successfully", async () => {
    const { req, res } = createMocks(
      userData,
      mockFile,
      existingUser
    );

    await C_authMe(req, res);

    expect(mockSendSuccess).toHaveBeenCalledWith(
      res,
      "User Found Successfully",
      existingUser
    );
  });

  it("should throw error if user is not logged in", async () => {
    const { req, res } = createMocks(
      userData,
      mockFile,
      undefined
    );

    await expect(
      C_authMe(req, res)
    ).rejects.toThrow("You are not logged in");

    expect(mockSendSuccess).not.toHaveBeenCalled();
  });
});
