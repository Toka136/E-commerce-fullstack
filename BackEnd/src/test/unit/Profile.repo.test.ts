import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  getUserProfile,
  updateUserProfile,
  verifyUser,
  updatePassword,
  findUser,
} from "../../modules/Profile/profile.repo";

const { mockFindUnique, mockUpdate } = vi.hoisted(() => ({
  mockFindUnique: vi.fn(),
  mockUpdate: vi.fn(),
}));

vi.mock("../../config/prisma", () => ({
  prisma: {
    user: {
      findUnique: mockFindUnique,
      update: mockUpdate,
    },
  },
}));

const mockUser = {
  id: "user-123",
  userName: "Toka",
  email: "test@example.com",
  password: "hashedPassword",
  verified: false,
};

const mockUpdateData = {
  userName: "New Name",
};

const mockError = new Error("Database Error");

beforeEach(() => {
  vi.clearAllMocks();

  mockFindUnique.mockResolvedValue(mockUser);
  mockUpdate.mockResolvedValue(mockUser);
});

// =====================================
// getUserProfile
// =====================================

describe("getUserProfile", () => {
  it("should get user profile successfully", async () => {
    const result = await getUserProfile(mockUser.id);

    expect(mockFindUnique).toHaveBeenCalledWith({
      where: { id: mockUser.id },
    });

    expect(mockFindUnique).toHaveBeenCalledOnce();
    expect(result).toEqual(mockUser);
  });

  it("should throw error if finding user fails", async () => {
    mockFindUnique.mockRejectedValue(mockError);

    await expect(getUserProfile(mockUser.id)).rejects.toThrow(mockError);

    expect(mockFindUnique).toHaveBeenCalledOnce();
  });
});

// =====================================
// updateUserProfile
// =====================================

describe("updateUserProfile", () => {
  it("should update user profile successfully", async () => {
    const result = await updateUserProfile(
      mockUser.id,
      mockUpdateData
    );

    expect(mockUpdate).toHaveBeenCalledWith({
      where: { id: mockUser.id },
      data: mockUpdateData,
    });

    expect(mockUpdate).toHaveBeenCalledOnce();
    expect(result).toEqual(mockUser);
  });

  it("should throw error if updating user profile fails", async () => {
    mockUpdate.mockRejectedValue(mockError);

    await expect(
      updateUserProfile(mockUser.id, mockUpdateData)
    ).rejects.toThrow(mockError);

    expect(mockUpdate).toHaveBeenCalledOnce();
  });
});

// =====================================
// verifyUser
// =====================================

describe("verifyUser", () => {
  it("should verify user successfully", async () => {
    const result = await verifyUser(mockUser.id);

    expect(mockUpdate).toHaveBeenCalledWith({
      where: { id: mockUser.id },
      data: { verified: true },
    });

    expect(mockUpdate).toHaveBeenCalledOnce();
    expect(result).toEqual(mockUser);
  });

  it("should throw error if verifying user fails", async () => {
    mockUpdate.mockRejectedValue(mockError);

    await expect(verifyUser(mockUser.id)).rejects.toThrow(mockError);

    expect(mockUpdate).toHaveBeenCalledOnce();
  });
});

// =====================================
// updatePassword
// =====================================

describe("updatePassword", () => {
  it("should update password successfully", async () => {
    const newPassword = "newHashedPassword";

    const result = await updatePassword(mockUser.id, newPassword);

    expect(mockUpdate).toHaveBeenCalledWith({
      where: { id: mockUser.id },
      data: { password: newPassword },
    });

    expect(mockUpdate).toHaveBeenCalledOnce();
    expect(result).toEqual(mockUser);
  });

  it("should throw error if updating password fails", async () => {
    mockUpdate.mockRejectedValue(mockError);

    await expect(
      updatePassword(mockUser.id, "newHashedPassword")
    ).rejects.toThrow(mockError);

    expect(mockUpdate).toHaveBeenCalledOnce();
  });
});

// =====================================
// findUser
// =====================================

describe("findUser", () => {
  it("should find user by email successfully", async () => {
    const result = await findUser(mockUser.email);

    expect(mockFindUnique).toHaveBeenCalledWith({
      where: { email: mockUser.email },
    });

    expect(mockFindUnique).toHaveBeenCalledOnce();
    expect(result).toEqual(mockUser);
  });

  it("should throw error if finding user fails", async () => {
    mockFindUnique.mockRejectedValue(mockError);

    await expect(findUser(mockUser.email)).rejects.toThrow(mockError);

    expect(mockFindUnique).toHaveBeenCalledOnce();
  });
});