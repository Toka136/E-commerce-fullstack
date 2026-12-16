import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  getUserProfileS,
  updateUserProfileS,
} from "../../modules/Profile/profile.service";

const {
  mockGetWishListItemsCount,
  mockGetOrdersCountByUserId,
  mockGetUserProfile,
  mockUpdateUserProfile,
  mockUploadToCloudinary,
  mockDestroy,
} = vi.hoisted(() => ({
  mockGetWishListItemsCount: vi.fn(),
  mockGetOrdersCountByUserId: vi.fn(),
  mockGetUserProfile: vi.fn(),
  mockUpdateUserProfile: vi.fn(),
  mockUploadToCloudinary: vi.fn(),
  mockDestroy: vi.fn(),
}));

vi.mock("../../modules/Wishlist/WishList.repo", () => ({
  getWishListItemsCount: mockGetWishListItemsCount,
}));

vi.mock("../../modules/Orders/order.repo", () => ({
  getOrdersCountByUserId: mockGetOrdersCountByUserId,
}));

vi.mock("../../modules/Profile/profile.repo", () => ({
  getUserProfile: mockGetUserProfile,
  updateUserProfile: mockUpdateUserProfile,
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

const mockUser = {
  id: "user-123",
  userName: "Toka",
  email: "test@example.com",
  image: "old-image-url",
  imagePublicId: "old-image-id",
};

const mockProfile = {
  userName: "New Name",
};

const mockError = new Error("Something went wrong");

const mockFile = {
  buffer: Buffer.from("test image"),
  filename: "new-image.jpg",
} as Express.Multer.File;

const mockUploadedImage = {
  secure_url: "new-image-url",
  public_id: "new-image-id",
};

beforeEach(() => {
  vi.clearAllMocks();

  mockGetWishListItemsCount.mockResolvedValue(5);
  mockGetOrdersCountByUserId.mockResolvedValue(3);
  mockGetUserProfile.mockResolvedValue(mockUser);
  mockUpdateUserProfile.mockResolvedValue(mockUser);
  mockUploadToCloudinary.mockResolvedValue(mockUploadedImage);
  mockDestroy.mockResolvedValue({ result: "ok" });
});

// =====================================
// getUserProfileS
// =====================================

describe("getUserProfileS", () => {
  it("should get user profile with orders and wishlist counts successfully", async () => {
    const result = await getUserProfileS(mockUser.id);

    expect(mockGetWishListItemsCount).toHaveBeenCalledWith(mockUser.id);
    expect(mockGetOrdersCountByUserId).toHaveBeenCalledWith(mockUser.id);
    expect(mockGetUserProfile).toHaveBeenCalledWith(mockUser.id);

    expect(result).toEqual({
      ...mockUser,
      ordersCount: 3,
      wishListItemsCount: 5,
    });
  });

  it("should throw error if getting wishlist count fails", async () => {
    mockGetWishListItemsCount.mockRejectedValue(mockError);

    await expect(getUserProfileS(mockUser.id)).rejects.toThrow(mockError);

    expect(mockGetWishListItemsCount).toHaveBeenCalledOnce();
    expect(mockGetOrdersCountByUserId).not.toHaveBeenCalled();
    expect(mockGetUserProfile).not.toHaveBeenCalled();
  });

  it("should throw error if getting orders count fails", async () => {
    mockGetOrdersCountByUserId.mockRejectedValue(mockError);

    await expect(getUserProfileS(mockUser.id)).rejects.toThrow(mockError);

    expect(mockGetWishListItemsCount).toHaveBeenCalledOnce();
    expect(mockGetOrdersCountByUserId).toHaveBeenCalledOnce();
    expect(mockGetUserProfile).not.toHaveBeenCalled();
  });

  it("should throw error if getting user profile fails", async () => {
    mockGetUserProfile.mockRejectedValue(mockError);

    await expect(getUserProfileS(mockUser.id)).rejects.toThrow(mockError);

    expect(mockGetWishListItemsCount).toHaveBeenCalledOnce();
    expect(mockGetOrdersCountByUserId).toHaveBeenCalledOnce();
    expect(mockGetUserProfile).toHaveBeenCalledOnce();
  });
});

// =====================================
// updateUserProfileS
// =====================================

describe("updateUserProfileS", () => {
  it("should update user profile successfully without uploading an image", async () => {
    const updateData = { ...mockProfile };

    const result = await updateUserProfileS(
      mockUser.id,
      updateData
    );

    expect(mockGetUserProfile).not.toHaveBeenCalled();
    expect(mockUploadToCloudinary).not.toHaveBeenCalled();
    expect(mockDestroy).not.toHaveBeenCalled();

    expect(mockUpdateUserProfile).toHaveBeenCalledWith(
      mockUser.id,
      updateData
    );

    expect(mockUpdateUserProfile).toHaveBeenCalledOnce();
    expect(result).toEqual(mockUser);
  });

  it("should update profile and upload new image successfully", async () => {
    const updateData = { ...mockProfile };

    const result = await updateUserProfileS(
      mockUser.id,
      updateData,
      mockFile
    );

    expect(mockGetUserProfile).toHaveBeenCalledWith(mockUser.id);

    expect(mockUploadToCloudinary).toHaveBeenCalledWith(
      mockFile.buffer,
      "users"
    );

    expect(mockDestroy).toHaveBeenCalledWith("old-image-id");

    expect(mockUpdateUserProfile).toHaveBeenCalledWith(
      mockUser.id,
      {
        ...mockProfile,
        image: "new-image-url",
        imagePublicId: "new-image-id",
      }
    );

    expect(result).toEqual(mockUser);
  });

  it("should not delete old image if user does not have one", async () => {
    mockGetUserProfile.mockResolvedValue({
      ...mockUser,
      imagePublicId: null,
    });

    const updateData = { ...mockProfile };

    await updateUserProfileS(
      mockUser.id,
      updateData,
      mockFile
    );

    expect(mockUploadToCloudinary).toHaveBeenCalledOnce();
    expect(mockDestroy).not.toHaveBeenCalled();

    expect(mockUpdateUserProfile).toHaveBeenCalledWith(
      mockUser.id,
      {
        ...mockProfile,
        image: "new-image-url",
        imagePublicId: "new-image-id",
      }
    );
  });

  it("should throw error if getting user profile fails", async () => {
    mockGetUserProfile.mockRejectedValue(mockError);

    await expect(
      updateUserProfileS(mockUser.id, { ...mockProfile }, mockFile)
    ).rejects.toThrow(mockError);

    expect(mockUploadToCloudinary).not.toHaveBeenCalled();
    expect(mockUpdateUserProfile).not.toHaveBeenCalled();
  });

  it("should throw error if uploading image fails", async () => {
    mockUploadToCloudinary.mockRejectedValue(mockError);

    await expect(
      updateUserProfileS(mockUser.id, { ...mockProfile }, mockFile)
    ).rejects.toThrow(mockError);

    expect(mockGetUserProfile).toHaveBeenCalledOnce();
    expect(mockDestroy).not.toHaveBeenCalled();
    expect(mockUpdateUserProfile).not.toHaveBeenCalled();
  });

  it("should throw error if deleting old image fails", async () => {
    mockDestroy.mockRejectedValue(mockError);

    await expect(
      updateUserProfileS(mockUser.id, { ...mockProfile }, mockFile)
    ).rejects.toThrow(mockError);

    expect(mockUploadToCloudinary).toHaveBeenCalledOnce();
    expect(mockDestroy).toHaveBeenCalledWith("old-image-id");
    expect(mockUpdateUserProfile).not.toHaveBeenCalled();
  });

  it("should throw error if updating user profile fails", async () => {
    mockUpdateUserProfile.mockRejectedValue(mockError);

    await expect(
      updateUserProfileS(mockUser.id, { ...mockProfile }, mockFile)
    ).rejects.toThrow(mockError);

    expect(mockUploadToCloudinary).toHaveBeenCalledOnce();
    expect(mockDestroy).toHaveBeenCalledWith("old-image-id");
    expect(mockUpdateUserProfile).toHaveBeenCalledOnce();
  });
});