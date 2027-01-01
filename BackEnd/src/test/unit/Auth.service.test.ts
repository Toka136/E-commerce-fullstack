import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  mockFindUser,
  mockRegister,
  mockHashPassword,
  mockCompare,
  mockUploadImage,
  mockDeleteImage,
  mockCreateEmail,
  mockIssueTokens,
  mockJwtVerify,
} = vi.hoisted(() => ({
  mockFindUser: vi.fn(),
  mockRegister: vi.fn(),
  mockHashPassword: vi.fn(),
  mockCompare: vi.fn(),
  mockUploadImage: vi.fn(),
  mockDeleteImage: vi.fn(),
  mockCreateEmail: vi.fn(),
  mockIssueTokens: vi.fn(),
  mockJwtVerify: vi.fn(),
}));

// Repositories
vi.mock("../../modules/Auth/Auth.repo", () => ({
  findUser: mockFindUser,
  R_register: mockRegister,
}));

// Auth Utils
vi.mock("../../modules/Auth/utils/authUtils", () => ({
  hashPassword: mockHashPassword,
  issueTokens: mockIssueTokens,
}));

// Image Storage
vi.mock("../../utils/imageStorage", () => ({
  uploadImage: mockUploadImage,
  deleteImage: mockDeleteImage,
}));

// Bcrypt
vi.mock("bcrypt", () => ({
  default: {
    compare: mockCompare,
  },
}));

// Email
vi.mock("../../utils/createEmail", () => ({
  createEmail: mockCreateEmail,
}));

// JWT
vi.mock("jsonwebtoken", () => ({
  default: {
    verify: mockJwtVerify,
  },
}));

import {
  S_register,
  S_login,
  S_refreshToken,
} from "../../modules/Auth/Auth.service";

import appError from "../../utils/errorClass";
import { responseStatus } from "../../utils/responseStatus";

// =====================================
// Test Data
// =====================================

const userData = {
  userName: "Toka",
  email: "toka@example.com",
  password: "Password123!",
  phoneNumber: "01012345678",
};

const loginData = {
  email: "toka@example.com",
  password: "Password123!",
};

const existingUser = {
  id: "user-123",
  userName: "Toka",
  email: "toka@example.com",
  password: "hashedPassword123",
  phoneNumber: "01012345678",
  image: null,
  imagePublicId: null,
  verified: true,
  role: "USER",
  createdAt: new Date(),
  updatedAt: new Date(),
};

const unverifiedUser = {
  ...existingUser,
  verified: false,
};

const createdUser = {
  ...existingUser,
};

const hashedPassword = "hashedPassword123";

const mockImageData = {
  image: "https://cloudinary.com/profile.jpg",
  imagePublicId: "users/image-123",
};

const mockUploadedImage = {
  url: mockImageData.image,
  publicId: mockImageData.imagePublicId,
};

const mockFile = {
  buffer: Buffer.from("fake image"),
  originalname: "profile.jpg",
  mimetype: "image/jpeg",
  size: 1024,
} as Express.Multer.File;

const accessToken = "mock-access-token";
const refreshToken = "mock-refresh-token";

const tokens = {
  accessToken,
  refreshToken,
};

const mockDecodedToken = {
  id: existingUser.id,
  email: existingUser.email,
  role: existingUser.role,
};

const mockError = new Error("Something went wrong");

// =====================================
// Setup
// =====================================

beforeEach(() => {
  vi.clearAllMocks();

  mockFindUser.mockResolvedValue(null);

  mockHashPassword.mockResolvedValue(hashedPassword);
  mockCompare.mockResolvedValue(true);

  mockUploadImage.mockResolvedValue(mockUploadedImage);
  mockDeleteImage.mockResolvedValue(undefined);

  mockRegister.mockResolvedValue(createdUser);
  mockCreateEmail.mockResolvedValue(undefined);

  mockIssueTokens.mockReturnValue(tokens);
  mockJwtVerify.mockReturnValue(mockDecodedToken);
});

// =====================================
// Register
// =====================================

describe("register", () => {
  it("should throw error if user already exists", async () => {
    mockFindUser.mockResolvedValue(existingUser);

    const error = new appError(
      "User Already Exists",
      400,
      responseStatus.FAILED
    );

    await expect(S_register(userData)).rejects.toThrow(error);

    expect(mockFindUser).toHaveBeenCalledWith(userData.email);

    expect(mockHashPassword).not.toHaveBeenCalled();
    expect(mockUploadImage).not.toHaveBeenCalled();
    expect(mockRegister).not.toHaveBeenCalled();
    expect(mockCreateEmail).not.toHaveBeenCalled();
  });

  it("should register user successfully without image", async () => {
    const result = await S_register({ ...userData });

    expect(mockFindUser).toHaveBeenCalledWith(userData.email);

    expect(mockHashPassword).toHaveBeenCalledWith(
      userData.password
    );

    expect(mockUploadImage).not.toHaveBeenCalled();

    expect(mockRegister).toHaveBeenCalledWith({
      ...userData,
      password: hashedPassword,
    });

    expect(mockCreateEmail).toHaveBeenCalledWith(
      createdUser.id,
      createdUser.email
    );

    expect(result).toEqual({ newUser: createdUser });
  });

  it("should register user successfully with image", async () => {
    const result = await S_register(
      { ...userData },
      mockFile
    );

    expect(mockHashPassword).toHaveBeenCalledWith(
      userData.password
    );

    expect(mockUploadImage).toHaveBeenCalledWith(
      mockFile,
      "users"
    );

    expect(mockRegister).toHaveBeenCalledWith({
      ...userData,
      password: hashedPassword,
      image: mockImageData.image,
      imagePublicId: mockImageData.imagePublicId,
    });

    expect(mockCreateEmail).toHaveBeenCalledWith(
      createdUser.id,
      createdUser.email
    );

    expect(result).toEqual({ newUser: createdUser });
  });

  it("should throw error if password hashing fails", async () => {
    mockHashPassword.mockRejectedValue(mockError);

    await expect(
      S_register({ ...userData }, mockFile)
    ).rejects.toThrow(mockError);

    expect(mockUploadImage).not.toHaveBeenCalled();
    expect(mockRegister).not.toHaveBeenCalled();
    expect(mockCreateEmail).not.toHaveBeenCalled();
  });

  it("should throw error if image upload fails", async () => {
    mockUploadImage.mockRejectedValue(mockError);

    await expect(
      S_register({ ...userData }, mockFile)
    ).rejects.toThrow(mockError);

    expect(mockRegister).not.toHaveBeenCalled();
    expect(mockCreateEmail).not.toHaveBeenCalled();
    expect(mockDeleteImage).not.toHaveBeenCalled();
  });

  it("should delete uploaded image if registration fails", async () => {
    mockRegister.mockRejectedValue(mockError);

    await expect(
      S_register({ ...userData }, mockFile)
    ).rejects.toThrow(mockError);

    expect(mockDeleteImage).toHaveBeenCalledWith(
      mockImageData.imagePublicId
    );

    expect(mockCreateEmail).not.toHaveBeenCalled();
  });

  it("should delete uploaded image if createEmail fails", async () => {
    mockCreateEmail.mockRejectedValue(mockError);

    await expect(
      S_register({ ...userData }, mockFile)
    ).rejects.toThrow(mockError);

    expect(mockRegister).toHaveBeenCalled();

    expect(mockDeleteImage).toHaveBeenCalledWith(
      mockImageData.imagePublicId
    );
  });

  it("should propagate registration error without image", async () => {
    mockRegister.mockRejectedValue(mockError);

    await expect(
      S_register({ ...userData })
    ).rejects.toThrow(mockError);

    expect(mockDeleteImage).toHaveBeenCalledWith(undefined);
  });
});

// =====================================
// Login
// =====================================

describe("login", () => {
  it("should throw error if user does not exist", async () => {
    mockFindUser.mockResolvedValue(null);

    await expect(S_login(loginData)).rejects.toThrow(
      "Invalid Credentials"
    );

    expect(mockFindUser).toHaveBeenCalledWith(loginData.email);

    expect(mockCompare).not.toHaveBeenCalled();
    expect(mockCreateEmail).not.toHaveBeenCalled();
    expect(mockIssueTokens).not.toHaveBeenCalled();
  });

  it("should throw error if password is incorrect", async () => {
    mockFindUser.mockResolvedValue(existingUser);
    mockCompare.mockResolvedValue(false);

    await expect(S_login(loginData)).rejects.toThrow(
      "Invalid Credentials"
    );

    expect(mockCompare).toHaveBeenCalledWith(
      loginData.password,
      existingUser.password
    );

    expect(mockCreateEmail).not.toHaveBeenCalled();
    expect(mockIssueTokens).not.toHaveBeenCalled();
  });

  it("should send verification email if user is not verified", async () => {
    mockFindUser.mockResolvedValue(unverifiedUser);

    await expect(S_login(loginData)).rejects.toThrow(
      "Your email is not verified. A new verification email has been sent. Please check your inbox"
    );

    expect(mockCompare).toHaveBeenCalledWith(
      loginData.password,
      unverifiedUser.password
    );

    expect(mockCreateEmail).toHaveBeenCalledWith(
      unverifiedUser.id,
      unverifiedUser.email
    );

    expect(mockIssueTokens).not.toHaveBeenCalled();
  });

  it("should login successfully and return user with tokens", async () => {
    mockFindUser.mockResolvedValue(existingUser);

    const result = await S_login(loginData);

    expect(mockFindUser).toHaveBeenCalledWith(loginData.email);

    expect(mockCompare).toHaveBeenCalledWith(
      loginData.password,
      existingUser.password
    );

    expect(mockIssueTokens).toHaveBeenCalledWith(existingUser);

    expect(result).toEqual({
      newUser: existingUser,
      accessToken,
      refreshToken,
    });
  });

  it("should propagate error if createEmail fails", async () => {
    mockFindUser.mockResolvedValue(unverifiedUser);
    mockCreateEmail.mockRejectedValue(mockError);

    await expect(S_login(loginData)).rejects.toThrow(mockError);

    expect(mockIssueTokens).not.toHaveBeenCalled();
  });

  it("should propagate error if bcrypt comparison fails", async () => {
    mockFindUser.mockResolvedValue(existingUser);
    mockCompare.mockRejectedValue(mockError);

    await expect(S_login(loginData)).rejects.toThrow(mockError);

    expect(mockIssueTokens).not.toHaveBeenCalled();
    expect(mockCreateEmail).not.toHaveBeenCalled();
  });

  it("should propagate error if findUser fails", async () => {
    mockFindUser.mockRejectedValue(mockError);

    await expect(S_login(loginData)).rejects.toThrow(mockError);

    expect(mockCompare).not.toHaveBeenCalled();
    expect(mockIssueTokens).not.toHaveBeenCalled();
  });
});

// =====================================
// Refresh Token
// =====================================

describe("refreshToken", () => {
  it("should throw error if refresh token is not provided", async () => {
    await expect(S_refreshToken("")).rejects.toThrow(
      "Refresh Token Not Found"
    );

    expect(mockJwtVerify).not.toHaveBeenCalled();
    expect(mockFindUser).not.toHaveBeenCalled();
    expect(mockIssueTokens).not.toHaveBeenCalled();
  });

  it("should throw error if decoded token is null", async () => {
    mockJwtVerify.mockReturnValue(null);

    await expect(
      S_refreshToken("invalid-token")
    ).rejects.toThrow("Invalid Token");

    expect(mockJwtVerify).toHaveBeenCalledWith(
      "invalid-token",
      process.env.JWT_SECRET_KEY
    );

    expect(mockFindUser).not.toHaveBeenCalled();
    expect(mockIssueTokens).not.toHaveBeenCalled();
  });

  it("should throw error if decoded token is not an object", async () => {
    mockJwtVerify.mockReturnValue("invalid-payload");

    await expect(
      S_refreshToken("invalid-token")
    ).rejects.toThrow("Invalid Token");

    expect(mockFindUser).not.toHaveBeenCalled();
    expect(mockIssueTokens).not.toHaveBeenCalled();
  });

  it("should throw error if user does not exist", async () => {
    mockFindUser.mockResolvedValue(null);

    await expect(
      S_refreshToken("valid-token")
    ).rejects.toThrow("User Not Found");

    expect(mockJwtVerify).toHaveBeenCalledWith(
      "valid-token",
      process.env.JWT_SECRET_KEY
    );

    expect(mockFindUser).toHaveBeenCalledWith(
      mockDecodedToken.email
    );

    expect(mockIssueTokens).not.toHaveBeenCalled();
  });

  it("should refresh tokens successfully", async () => {
    mockFindUser.mockResolvedValue(existingUser);

    const result = await S_refreshToken("valid-token");

    expect(mockJwtVerify).toHaveBeenCalledWith(
      "valid-token",
      process.env.JWT_SECRET_KEY
    );

    expect(mockFindUser).toHaveBeenCalledWith(
      existingUser.email
    );

    expect(mockIssueTokens).toHaveBeenCalledWith(existingUser);

    expect(result).toEqual({
      newUser: existingUser,
      accessToken,
      refreshToken,
    });
  });

  it("should propagate error if jwt.verify fails", async () => {
    mockJwtVerify.mockImplementation(() => {
      throw mockError;
    });

    await expect(
      S_refreshToken("invalid-token")
    ).rejects.toThrow(mockError);

    expect(mockFindUser).not.toHaveBeenCalled();
    expect(mockIssueTokens).not.toHaveBeenCalled();
  });

  it("should propagate error if findUser fails", async () => {
    mockFindUser.mockRejectedValue(mockError);

    await expect(
      S_refreshToken("valid-token")
    ).rejects.toThrow(mockError);

    expect(mockIssueTokens).not.toHaveBeenCalled();
  });
});