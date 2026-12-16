import { beforeEach, describe, expect, it, vi } from "vitest";
import { Prisma } from "../../generated/prisma/client";

// 1. Mock repository functions
const {
  mockGetCouponByCode,
  mockGetCouponUsage,
  mockGetCartByUserId,
  mockAddCouponToCart,
} = vi.hoisted(() => ({
  mockGetCouponByCode: vi.fn(),
  mockGetCouponUsage: vi.fn(),
  mockGetCartByUserId: vi.fn(),
  mockAddCouponToCart: vi.fn(),
}));

vi.mock("../../modules/Coupon/Coupon.repo", () => ({
  getCouponByCode: mockGetCouponByCode,
 
}));
vi.mock("../../modules/CouponUsage/CouponUsage.repo", () => ({
     getCouponUsageByUserIdAndCouponId: mockGetCouponUsage,
}));

vi.mock("../../modules/Cart/Cart.repo", () => ({
  getCartByUserId: mockGetCartByUserId,
  addCouponToCart: mockAddCouponToCart,
}));

import { addCouponToCartS } from "../../modules/Cart/Cart.service";

// Test data
const userId = "user-123";
const couponId = "coupon-123";
const couponCode="coupon"

const couponData = {
  id: couponId,
  code:couponCode,
  isActive: true,
  type: "FIXED",
  discount: 20,
  minAmount: new Prisma.Decimal(50),
  maxAmount: new Prisma.Decimal(500),
  maxUses: 100,
  useCount: 5,
  maxUsesPerUser: 2,
  startDate: new Date(Date.now() - 24 * 60 * 60 * 1000),
  endDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
};

const cartData = {
  userId,
  couponId: null,
  subtotal: new Prisma.Decimal(100),
};

const newCart = {
  ...cartData,
  couponId,
  discountAmount: new Prisma.Decimal(20),
};

const setupValidScenario = () => {
  mockGetCouponByCode.mockResolvedValue(couponData);
  mockGetCartByUserId.mockResolvedValue(cartData);
  mockGetCouponUsage.mockResolvedValue({ usageCount: 0 });
  mockAddCouponToCart.mockResolvedValue(newCart);
};

beforeEach(() => {
  vi.clearAllMocks();
});

// =====================================
// addCouponToCartS
// =================== ==================
describe("addCouponToCartS", () => {
  it("should apply coupon successfully", async () => {
    setupValidScenario();

    const result = await addCouponToCartS({
      userId,
      couponCode,
    });

    expect(mockGetCouponByCode).toHaveBeenCalledWith(couponCode);
    expect(mockGetCartByUserId).toHaveBeenCalledWith(userId);

    expect(mockGetCouponUsage).toHaveBeenCalledWith(
      userId,
      couponId
    );

    expect(mockAddCouponToCart).toHaveBeenCalledWith(
      userId,
      couponId,
      expect.anything(),
      expect.anything()
    );

    expect(result).toEqual({
      cart: newCart,
    });
  });

  it("should throw 404 if coupon does not exist", async () => {
    mockGetCouponByCode.mockResolvedValue(null);

    await expect(
      addCouponToCartS({ userId, couponCode })
    ).rejects.toMatchObject({
      message: "Coupon Not Found",
      statusCode: 404,
    });

    expect(mockGetCartByUserId).toHaveBeenCalledWith(userId);
    expect(mockGetCouponUsage).not.toHaveBeenCalled();
    expect(mockAddCouponToCart).not.toHaveBeenCalled();
  });

  it("should throw 404 if cart does not exist", async () => {
    mockGetCouponByCode.mockResolvedValue(couponData);
    mockGetCartByUserId.mockResolvedValue(null);

    await expect(
      addCouponToCartS({ userId, couponCode })
    ).rejects.toMatchObject({
      message: "Cart Not Found",
      statusCode: 404,
    });

    expect(mockGetCouponUsage).not.toHaveBeenCalled();
    expect(mockAddCouponToCart).not.toHaveBeenCalled();
  });

  it("should throw 400 if coupon is already applied", async () => {
    setupValidScenario();

    mockGetCartByUserId.mockResolvedValue({
      ...cartData,
      couponId: "another-coupon",
    });

    await expect(
      addCouponToCartS({ userId, couponCode })
    ).rejects.toMatchObject({
      message: "Coupon Already Applied",
      statusCode: 400,
    });

    expect(mockGetCouponUsage).not.toHaveBeenCalled();
    expect(mockAddCouponToCart).not.toHaveBeenCalled();
  });

  it("should throw 400 if coupon is not valid for cart", async () => {
    setupValidScenario();

    mockGetCouponByCode.mockResolvedValue({
      ...couponData,
      minAmount: new Prisma.Decimal(200),
    });

    await expect(
      addCouponToCartS({ userId, couponCode })
    ).rejects.toBeInstanceOf(Error);

    expect(mockGetCouponUsage).not.toHaveBeenCalled();
    expect(mockAddCouponToCart).not.toHaveBeenCalled();
  });

  it("should throw 400 if user reached coupon usage limit", async () => {
    setupValidScenario();

    mockGetCouponUsage.mockResolvedValue({
      usageCount: 2,
    });

    await expect(
      addCouponToCartS({ userId, couponCode })
    ).rejects.toMatchObject({
      message: "Coupon usage limit reached",
      statusCode: 400,
    });

    expect(mockAddCouponToCart).not.toHaveBeenCalled();
  });

  it("should allow applying coupon if usage count is below limit", async () => {
    setupValidScenario();

    mockGetCouponUsage.mockResolvedValue({
      usageCount: 1,
    });

    const result = await addCouponToCartS({
      userId,
      couponCode,
    });

    expect(mockAddCouponToCart).toHaveBeenCalledOnce();
    expect(result).toEqual({
      cart: newCart,
    });
  });

  it("should pass repository error", async () => {
    const error = new Error("Database Error");

    mockGetCouponByCode.mockRejectedValue(error);

    await expect(
      addCouponToCartS({ userId, couponCode })
    ).rejects.toBe(error);
  });
});