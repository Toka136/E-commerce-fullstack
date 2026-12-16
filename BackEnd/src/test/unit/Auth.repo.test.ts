import { beforeEach, describe, expect, it, vi } from "vitest";

// Mocks
const { mockCreate, mockFindUnique } = vi.hoisted(() => ({
  mockCreate: vi.fn(),
  mockFindUnique: vi.fn(),
}));

vi.mock("../../config/prisma", () => ({
  prisma: {
    user: {
      create: mockCreate,
      findUnique: mockFindUnique,
    },
  },
}));

import { R_register, findUser } from "../../modules/Auth/Auth.repo";

// Test Data
const newUser = {
  userName: "Toka",
  email: "toka@example.com",
  password: "hashedPassword123",
  phoneNumber: "01012345678",
  image: "profile.jpg",
  imagePublicId: "image-123",
};

const createdUser = {
  id: "user-123",
  ...newUser,
};

beforeEach(() => {
  vi.clearAllMocks();
});

// R_register
describe("R_register", () => {
  it("should create a new user successfully", async () => {
    mockCreate.mockResolvedValue(createdUser);

    const result = await R_register(newUser);

    expect(mockCreate).toHaveBeenCalledOnce();

    expect(mockCreate).toHaveBeenCalledWith({
      data: {
        userName: newUser.userName,
        email: newUser.email,
        password: newUser.password,
        phoneNumber: newUser.phoneNumber,
        image: newUser.image,
        imagePublicId: newUser.imagePublicId,
      },
    });

    expect(result).toEqual(createdUser);
  });

  it("should create a user without optional fields", async () => {
    const userWithoutOptionalFields = {
      userName: "Toka",
      email: "toka@example.com",
      password: "hashedPassword123",
    };

    mockCreate.mockResolvedValue(userWithoutOptionalFields);

    const result = await R_register(userWithoutOptionalFields);

    expect(mockCreate).toHaveBeenCalledWith({
      data: {
        userName: userWithoutOptionalFields.userName,
        email: userWithoutOptionalFields.email,
        password: userWithoutOptionalFields.password,
      },
    });

    expect(result).toEqual(userWithoutOptionalFields);
  });

  it("should propagate database errors", async () => {
    const error = new Error("Database error");

    mockCreate.mockRejectedValue(error);

    await expect(R_register(newUser)).rejects.toThrow("Database error");
  });
});

// findUser
describe("findUser", () => {
  it("should find a user by email", async () => {
    mockFindUnique.mockResolvedValue(createdUser);

    const result = await findUser(newUser.email);

    expect(mockFindUnique).toHaveBeenCalledOnce();

    expect(mockFindUnique).toHaveBeenCalledWith({
      where: {
        email: newUser.email,
      },
    });

    expect(result).toEqual(createdUser);
  });

  it("should return null if user does not exist", async () => {
    mockFindUnique.mockResolvedValue(null);

    const result = await findUser("notfound@example.com");

    expect(result).toBeNull();
  });

  it("should propagate database errors", async () => {
    const error = new Error("Database error");

    mockFindUnique.mockRejectedValue(error);

    await expect(findUser(newUser.email)).rejects.toThrow("Database error");
  });
});