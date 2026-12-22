
import { Request, Response } from "express";
import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  mockGetCardsStats,
  mockSendSuccess,
} = vi.hoisted(() => ({
  mockGetCardsStats: vi.fn(),
  mockSendSuccess: vi.fn(),
}));

vi.mock("../../modules/Admin/admin.service", () => ({
  getCardsStats: mockGetCardsStats,
}));

vi.mock("../../modules/Address/utils/requestHelpers", () => ({
  sendSuccess: mockSendSuccess,
}));

import { getCards } from "../../modules/Admin/admin.controller";

// Test Data

const dummyCardsData = {
  inventoryStats: {
    totalInventory: 1420,
    growthPercentage: 8.5,
    isPositiveTrend: true,
    outOfStockTitles: 14,
  },
  revenueStats: {
    grossRevenue: 84500.75,
    growthPercentage: 12.3,
    isPositiveTrend: true,
    pendingRevenue: 6320.0,
  },
};

// Create mocks

const createMocks = () => {
  const req = {} as Request;

  const res = {} as Response;

  return { req, res };
};

beforeEach(() => {
  vi.clearAllMocks();

  mockGetCardsStats.mockResolvedValue(dummyCardsData);
});

// =====================================
// getCards
// =====================================

describe("getCards", () => {
  it("should get cards successfully", async () => {
    const { req, res } = createMocks();

    await getCards(req, res, vi.fn());

    expect(mockGetCardsStats).toHaveBeenCalledOnce();

    expect(mockSendSuccess).toHaveBeenCalledWith(
      res,
      "Cards Found Successfully",
      dummyCardsData
    );
  });

  it("should throw error if service fails", async () => {
    const { req, res } = createMocks();

    const error = new Error("Database Error");

    mockGetCardsStats.mockRejectedValue(error);

    await expect(
      getCards(req, res, vi.fn())
    ).rejects.toThrow(error);

    expect(mockSendSuccess).not.toHaveBeenCalled();
  });
});
