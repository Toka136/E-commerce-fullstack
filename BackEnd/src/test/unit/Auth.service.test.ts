import { beforeEach, describe, expect, it, vi } from "vitest";

// Mocks
const {
  mockFindUser,
  mockRegister,
  mockGenSalt,
  mockHash,
  mockCompare,
  mockUploadToCloudinary,
  mockDestroy,
  mockCreateEmail,
  mockTokenCreation,
  mockJwtVerify,
} = vi.hoisted(() => ({
  mockFindUser: vi.fn(),
  mockRegister: vi.fn(),
  mockGenSalt: vi.fn(),
  mockHash: vi.fn(),
  mockCompare: vi.fn(),
  mockUploadToCloudinary: vi.fn(),
  mockDestroy: vi.fn(),
  mockCreateEmail: vi.fn(),
  mockTokenCreation: vi.fn(),
  mockJwtVerify: vi.fn(),
}));

vi.mock("../../modules/Auth/Auth.repo", () => ({
  findUser: mockFindUser,
  R_register: mockRegister,
}));

vi.mock("bcrypt", () => ({
  default: {
    genSalt: mockGenSalt,
    hash: mockHash,
    compare: mockCompare,
  },
}));

vi.mock("../../utils/uploadToCloudinary", () => ({
  uploadToCloudinary: mockUploadToCloudinary,
}));

vi.mock("../../config/cloudinaryconfig", () => ({
  default: {
    uploader: {
      destroy: mockDestroy,
    },
  },
}));

vi.mock("../../utils/createEmail", () => ({
  createEmail: mockCreateEmail,
}));

vi.mock("../../utils/tokenCreation", () => ({
  TokenCreation: mockTokenCreation,
}));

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
// Test Data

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
  password: "hashedPassword123",
};

const hashedPassword = "hashedPassword123";

const mockSalt = "mockSalt";

const mockImage = {
  secure_url: "https://cloudinary.com/profile.jpg",
  publicid: "users/image-123",
};

const mockFile = {
  buffer: Buffer.from("fake image"),
  originalname: "profile.jpg",
  mimetype: "image/jpeg",
  size: 1024,
} as Express.Multer.File;

const accessToken = "mock-access-token";
const refreshToken = "mock-refresh-token";

const mockDecodedToken = {
  id: existingUser.id,
  email: existingUser.email,
  role: existingUser.role,
};

const mockError = new Error("Something went wrong");

beforeEach(() => {
  vi.clearAllMocks();
   mockFindUser.mockResolvedValue(null);
  mockGenSalt.mockResolvedValue(mockSalt);
  mockHash.mockResolvedValue(hashedPassword);
  mockCompare.mockResolvedValue(true);
  mockCreateEmail.mockResolvedValue(undefined);
  mockRegister.mockResolvedValue(createdUser);
  mockUploadToCloudinary.mockResolvedValue(mockImage);
  mockDestroy.mockResolvedValue({ result: "ok" });
  mockTokenCreation
    .mockReturnValueOnce(accessToken)
    .mockReturnValueOnce(refreshToken);
  mockJwtVerify.mockReturnValue(mockDecodedToken);

});
describe("register",()=>{
    it("user already existed",async()=>{
        mockFindUser.mockResolvedValue(existingUser)
       const err=new appError("User Already Exists",400,responseStatus.FAILED);
        await  expect( S_register(userData)).rejects.toThrow(err)
        expect(mockFindUser).toHaveBeenCalledWith(userData.email);
        expect(mockGenSalt).not.toHaveBeenCalled();
        expect(mockHash).not.toHaveBeenCalled();
        expect(mockRegister).not.toHaveBeenCalled();
        expect(mockCreateEmail).not.toHaveBeenCalled();

    })
      it("should register user successfully without image", async () => {
    mockFindUser.mockResolvedValue(null);
   

    const result = await S_register({ ...userData });

    expect(mockFindUser).toHaveBeenCalledWith(userData.email);

    expect(mockGenSalt).toHaveBeenCalledWith(10);

    expect(mockHash).toHaveBeenCalledWith(
      userData.password,
      mockSalt
    );

    expect(mockRegister).toHaveBeenCalledWith(
      expect.objectContaining({
        userName: userData.userName,
        email: userData.email,
        password: hashedPassword,
      })
    );

    expect(mockCreateEmail).toHaveBeenCalledWith(
      createdUser.id,
      createdUser.email
    );

    expect(result).toEqual({ newUser: createdUser });
  });
    it("should register user successfully with image", async () => {
    mockFindUser.mockResolvedValue(null);

    const result = await S_register({ ...userData }, mockFile);

    expect(mockUploadToCloudinary).toHaveBeenCalledWith(
      mockFile.buffer,
      "users"
    );

    expect(mockRegister).toHaveBeenCalledWith(
      expect.objectContaining({
        image: mockImage.secure_url,
        imagePublicId: mockImage.publicid,
        password: hashedPassword,
      })
    );

    expect(mockCreateEmail).toHaveBeenCalledWith(
      createdUser.id,
      createdUser.email
    );

    expect(result).toEqual({ newUser: createdUser });
  });
    it("should throw error if image upload fails", async () => {
    mockFindUser.mockResolvedValue(null);
    mockUploadToCloudinary.mockRejectedValue(mockError);

    await expect(
      S_register({ ...userData }, mockFile)
    ).rejects.toThrow(mockError);

    expect(mockRegister).not.toHaveBeenCalled();
    expect(mockCreateEmail).not.toHaveBeenCalled();
  });
})
describe("login", () => {
  it("should throw error if user does not exist", async () => {
    mockFindUser.mockResolvedValue(null);

    await expect(S_login(loginData)).rejects.toThrow(
      "Invalid Credentials"
    );

    expect(mockFindUser).toHaveBeenCalledWith(loginData.email);
    expect(mockCompare).not.toHaveBeenCalled();
    expect(mockCreateEmail).not.toHaveBeenCalled();
    expect(mockTokenCreation).not.toHaveBeenCalled();
  });

  it("should throw error if password is incorrect", async () => {
    mockFindUser.mockResolvedValue(existingUser);
    mockCompare.mockResolvedValue(false);

    await expect(S_login(loginData)).rejects.toThrow(
      "Invalid Credentials"
    );

    expect(mockFindUser).toHaveBeenCalledWith(loginData.email);

    expect(mockCompare).toHaveBeenCalledWith(
      loginData.password,
      existingUser.password
    );

    expect(mockCreateEmail).not.toHaveBeenCalled();
    expect(mockTokenCreation).not.toHaveBeenCalled();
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

    expect(mockTokenCreation).not.toHaveBeenCalled();
  });

  it("should login successfully and return user with tokens", async () => {
    mockFindUser.mockResolvedValue(existingUser);

    const result = await S_login(loginData);

    expect(mockFindUser).toHaveBeenCalledWith(loginData.email);

    expect(mockCompare).toHaveBeenCalledWith(
      loginData.password,
      existingUser.password
    );

    expect(mockTokenCreation).toHaveBeenCalledTimes(2);

    expect(mockTokenCreation).toHaveBeenNthCalledWith(
      1,
      {
        id: existingUser.id,
        email: existingUser.email,
        role: existingUser.role,
      },
      "15m"
    );

    expect(mockTokenCreation).toHaveBeenNthCalledWith(
      2,
      {
        id: existingUser.id,
        email: existingUser.email,
        role: existingUser.role,
      },
      "7d"
    );

    expect(result).toEqual({
      newUser: existingUser,
      accessToken,
      refreshToken,
    });
  });

  it("should propagate error if createEmail fails for unverified user", async () => {
    mockFindUser.mockResolvedValue(unverifiedUser);
    mockCreateEmail.mockRejectedValue(mockError);

    await expect(S_login(loginData)).rejects.toThrow(mockError);

    expect(mockCreateEmail).toHaveBeenCalledWith(
      unverifiedUser.id,
      unverifiedUser.email
    );

    expect(mockTokenCreation).not.toHaveBeenCalled();
  });

  it("should propagate error if bcrypt comparison fails", async () => {
    mockFindUser.mockResolvedValue(existingUser);
    mockCompare.mockRejectedValue(mockError);

    await expect(S_login(loginData)).rejects.toThrow(mockError);

    expect(mockTokenCreation).not.toHaveBeenCalled();
    expect(mockCreateEmail).not.toHaveBeenCalled();
  });
});
describe("refreshToken", () => {
  it("should throw error if refresh token is not provided", async () => {
    await expect(S_refreshToken("")).rejects.toThrow(
      "Refresh Token Not Found"
    );

    expect(mockJwtVerify).not.toHaveBeenCalled();
    expect(mockFindUser).not.toHaveBeenCalled();
    expect(mockTokenCreation).not.toHaveBeenCalled();
  });

  it("should throw error if decoded token is invalid", async () => {
    mockJwtVerify.mockReturnValue(null);

    await expect(S_refreshToken("invalid-token")).rejects.toThrow(
      "Invalid Token"
    );

    expect(mockJwtVerify).toHaveBeenCalledWith(
      "invalid-token",
      process.env.JWT_SECRET_KEY
    );

    expect(mockFindUser).not.toHaveBeenCalled();
    expect(mockTokenCreation).not.toHaveBeenCalled();
  });

  it("should throw error if decoded token is not an object", async () => {
    mockJwtVerify.mockReturnValue("invalid-payload");

    await expect(S_refreshToken("invalid-token")).rejects.toThrow(
      "Invalid Token"
    );

    expect(mockFindUser).not.toHaveBeenCalled();
    expect(mockTokenCreation).not.toHaveBeenCalled();
  });

  it("should throw error if user does not exist", async () => {
    mockJwtVerify.mockReturnValue(mockDecodedToken);
    mockFindUser.mockResolvedValue(null);

    await expect(S_refreshToken("valid-token")).rejects.toThrow(
      "User Not Found"
    );

    expect(mockJwtVerify).toHaveBeenCalledWith(
      "valid-token",
      process.env.JWT_SECRET_KEY
    );

    expect(mockFindUser).toHaveBeenCalledWith(mockDecodedToken.email);
    expect(mockTokenCreation).not.toHaveBeenCalled();
  });

  it("should refresh tokens successfully", async () => {
    mockJwtVerify.mockReturnValue(mockDecodedToken);
    mockFindUser.mockResolvedValue(existingUser);

    const result = await S_refreshToken("valid-token");

    expect(mockJwtVerify).toHaveBeenCalledWith(
      "valid-token",
      process.env.JWT_SECRET_KEY
    );

    expect(mockFindUser).toHaveBeenCalledWith(existingUser.email);

    expect(mockTokenCreation).toHaveBeenCalledTimes(2);

    expect(mockTokenCreation).toHaveBeenNthCalledWith(
      1,
      {
        id: existingUser.id,
        email: existingUser.email,
        role: existingUser.role,
      },
      "15m"
    );

    expect(mockTokenCreation).toHaveBeenNthCalledWith(
      2,
      {
        id: existingUser.id,
        email: existingUser.email,
        role: existingUser.role,
      },
      "7d"
    );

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

    await expect(S_refreshToken("invalid-token")).rejects.toThrow(
      mockError
    );

    expect(mockFindUser).not.toHaveBeenCalled();
    expect(mockTokenCreation).not.toHaveBeenCalled();
  });

  it("should propagate error if findUser fails", async () => {
    mockJwtVerify.mockReturnValue(mockDecodedToken);
    mockFindUser.mockRejectedValue(mockError);

    await expect(S_refreshToken("valid-token")).rejects.toThrow(
      mockError
    );

    expect(mockTokenCreation).not.toHaveBeenCalled();
  });
});