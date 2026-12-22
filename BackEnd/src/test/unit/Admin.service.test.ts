import { beforeEach, describe, expect, it, vi } from "vitest";

const {
  mockBooksCount,
  mockBooksCountByDate,
  mockBooksCountWStock0,
  mockGetCurrentMRevenue,
  mockGetPendingRevenue,
  mockGetPrevMRevenue,
  mockGetRevenue,
} = vi.hoisted(() => ({
  mockBooksCount: vi.fn(),
  mockBooksCountByDate: vi.fn(),
  mockBooksCountWStock0: vi.fn(),
  mockGetCurrentMRevenue: vi.fn(),
  mockGetPendingRevenue: vi.fn(),
  mockGetPrevMRevenue: vi.fn(),
  mockGetRevenue: vi.fn(),
}));

vi.mock("../../modules/Books/book.repo", () => ({
  booksCount: mockBooksCount,
  booksCountByDate: mockBooksCountByDate,
  booksCountWStock0: mockBooksCountWStock0,
}));

vi.mock("../../modules/Admin/revenu.repo", () => ({
  getCurrentMRevenue: mockGetCurrentMRevenue,
  getPendingRevenue: mockGetPendingRevenue,
  getPrevMRevenue: mockGetPrevMRevenue,
  getRevenue: mockGetRevenue,
}));

import {
  getCatalogInventoryStats,
  getGrossRevenueStats,
  getCardsStats,
} from "../../modules/Admin/admin.service";

// =====================================
// Test Data
// =====================================

const startOfCurrentMonth = new Date("2026-12-01T00:00:00.000Z");
const startOfPreviousMonth = new Date("2026-11-01T00:00:00.000Z");

const monthRanges = {
  startOfCurrentMonth,
  startOfPreviousMonth,
};

const dummyCardsData = {
  inventoryStats: {
    totalInventory: 100,
    growthPercentage: 0,
    isPositiveTrend: true,
    outOfStockTitles: 5,
  },
  revenueStats: {
    grossRevenue: 10000,
    growthPercentage: 100,
    isPositiveTrend: true,
    pendingRevenue: 500,
  },
};

beforeEach(() => {
  vi.clearAllMocks();

  // Books repository defaults
  mockBooksCount.mockResolvedValue(100);
  mockBooksCountByDate.mockResolvedValue(10);
  mockBooksCountWStock0.mockResolvedValue(5);

  // Revenue repository defaults
  mockGetRevenue.mockResolvedValue(10000);
  mockGetCurrentMRevenue.mockResolvedValue(2000);
  mockGetPrevMRevenue.mockResolvedValue(1000);
  mockGetPendingRevenue.mockResolvedValue(500);
});

// =====================================
// getGrossRevenueStats
// =====================================

describe("getGrossRevenueStats", () => {
  it("should return revenue statistics with positive growth", async () => {
    const result = await getGrossRevenueStats(monthRanges);

    expect(result).toEqual({
      grossRevenue: 10000,
      growthPercentage: 100,
      isPositiveTrend: true,
      pendingRevenue: 500,
    });
  });

  it("should return negative growth if current revenue is less than previous revenue", async () => {
    mockGetCurrentMRevenue.mockResolvedValue(500);
    mockGetPrevMRevenue.mockResolvedValue(1000);

    const result = await getGrossRevenueStats(monthRanges);

    expect(result.growthPercentage).toBe(-50);
    expect(result.isPositiveTrend).toBe(false);
  });

  it("should return zero growth if current and previous revenue are equal", async () => {
    mockGetCurrentMRevenue.mockResolvedValue(1000);
    mockGetPrevMRevenue.mockResolvedValue(1000);

    const result = await getGrossRevenueStats(monthRanges);

    expect(result.growthPercentage).toBe(0);
    expect(result.isPositiveTrend).toBe(true);
  });

  it("should return 100% growth if previous revenue is zero and current revenue is positive", async () => {
    mockGetCurrentMRevenue.mockResolvedValue(500);
    mockGetPrevMRevenue.mockResolvedValue(0);

    const result = await getGrossRevenueStats(monthRanges);

    expect(result.growthPercentage).toBe(100);
    expect(result.isPositiveTrend).toBe(true);
  });

  it("should return zero growth if both current and previous revenue are zero", async () => {
    mockGetCurrentMRevenue.mockResolvedValue(0);
    mockGetPrevMRevenue.mockResolvedValue(0);

    const result = await getGrossRevenueStats(monthRanges);

    expect(result.growthPercentage).toBe(0);
    expect(result.isPositiveTrend).toBe(true);
  });

  it("should convert revenue values to numbers", async () => {
    mockGetRevenue.mockResolvedValue("10000");
    mockGetCurrentMRevenue.mockResolvedValue("2000");
    mockGetPrevMRevenue.mockResolvedValue("1000");
    mockGetPendingRevenue.mockResolvedValue("500");

    const result = await getGrossRevenueStats(monthRanges);

    expect(result.grossRevenue).toBe(10000);
    expect(result.pendingRevenue).toBe(500);
  });

  it("should call revenue repositories with the correct arguments", async () => {
    await getGrossRevenueStats(monthRanges);

    expect(mockGetRevenue).toHaveBeenCalledOnce();

    expect(mockGetCurrentMRevenue).toHaveBeenCalledWith(
      startOfCurrentMonth
    );

    expect(mockGetPrevMRevenue).toHaveBeenCalledWith(
      startOfPreviousMonth,
      startOfCurrentMonth
    );

    expect(mockGetPendingRevenue).toHaveBeenCalledOnce();
  });

  it("should throw an error if getting gross revenue fails", async () => {
    const error = new Error("Database Error");

    mockGetRevenue.mockRejectedValue(error);

    await expect(
      getGrossRevenueStats(monthRanges)
    ).rejects.toThrow(error);
  });

  it("should throw an error if getting current month revenue fails", async () => {
    const error = new Error("Current Revenue Error");

    mockGetCurrentMRevenue.mockRejectedValue(error);

    await expect(
      getGrossRevenueStats(monthRanges)
    ).rejects.toThrow(error);
  });

  it("should throw an error if getting previous month revenue fails", async () => {
    const error = new Error("Previous Revenue Error");

    mockGetPrevMRevenue.mockRejectedValue(error);

    await expect(
      getGrossRevenueStats(monthRanges)
    ).rejects.toThrow(error);
  });

  it("should throw an error if getting pending revenue fails", async () => {
    const error = new Error("Pending Revenue Error");

    mockGetPendingRevenue.mockRejectedValue(error);

    await expect(
      getGrossRevenueStats(monthRanges)
    ).rejects.toThrow(error);
  });
});

// =====================================
// getCatalogInventoryStats
// =====================================

describe("getCatalogInventoryStats", () => {
  it("should return inventory statistics with positive growth", async () => {
    mockBooksCountByDate
      .mockResolvedValueOnce(20)
      .mockResolvedValueOnce(10);

    const result = await getCatalogInventoryStats(monthRanges);

    expect(result).toEqual({
      totalInventory: 100,
      growthPercentage: 100,
      isPositiveTrend: true,
      outOfStockTitles: 5,
    });
  });

  it("should return negative growth if current month count is less than previous month count", async () => {
    mockBooksCountByDate
      .mockResolvedValueOnce(5)
      .mockResolvedValueOnce(10);

    const result = await getCatalogInventoryStats(monthRanges);

    expect(result.growthPercentage).toBe(-50);
    expect(result.isPositiveTrend).toBe(false);
  });

  it("should return zero growth if current and previous counts are equal", async () => {
    mockBooksCountByDate
      .mockResolvedValueOnce(10)
      .mockResolvedValueOnce(10);

    const result = await getCatalogInventoryStats(monthRanges);

    expect(result.growthPercentage).toBe(0);
    expect(result.isPositiveTrend).toBe(true);
  });

  it("should return 100% growth if previous count is zero and current count is positive", async () => {
    mockBooksCountByDate
      .mockResolvedValueOnce(10)
      .mockResolvedValueOnce(0);

    const result = await getCatalogInventoryStats(monthRanges);

    expect(result.growthPercentage).toBe(100);
    expect(result.isPositiveTrend).toBe(true);
  });

  it("should return zero growth if both current and previous counts are zero", async () => {
    mockBooksCountByDate
      .mockResolvedValueOnce(0)
      .mockResolvedValueOnce(0);

    const result = await getCatalogInventoryStats(monthRanges);

    expect(result.growthPercentage).toBe(0);
    expect(result.isPositiveTrend).toBe(true);
  });

  it("should call books repositories with the correct arguments", async () => {
    await getCatalogInventoryStats(monthRanges);

    expect(mockBooksCount).toHaveBeenCalledOnce();

    expect(mockBooksCountByDate).toHaveBeenNthCalledWith(
      1,
      startOfCurrentMonth
    );

    expect(mockBooksCountByDate).toHaveBeenNthCalledWith(
      2,
      startOfPreviousMonth,
      startOfCurrentMonth
    );

    expect(mockBooksCountWStock0).toHaveBeenCalledOnce();
  });

  it("should throw an error if getting total books count fails", async () => {
    const error = new Error("Books Count Error");

    mockBooksCount.mockRejectedValue(error);

    await expect(
      getCatalogInventoryStats(monthRanges)
    ).rejects.toThrow(error);
  });

  it("should throw an error if getting books count by date fails", async () => {
    const error = new Error("Books Date Count Error");

    mockBooksCountByDate.mockRejectedValue(error);

    await expect(
      getCatalogInventoryStats(monthRanges)
    ).rejects.toThrow(error);
  });

  it("should throw an error if getting out of stock count fails", async () => {
    const error = new Error("Out Of Stock Error");

    mockBooksCountWStock0.mockRejectedValue(error);

    await expect(
      getCatalogInventoryStats(monthRanges)
    ).rejects.toThrow(error);
  });
});

// =====================================
// getCardsStats
// =====================================

describe("getCardsStats", () => {
  it("should return inventory and revenue statistics", async () => {
    const result = await getCardsStats();

    expect(result).toEqual(dummyCardsData);
  });

  it("should pass the correct date ranges to repositories", async () => {
    const now = new Date("2026-12-08T12:00:00.000Z");

    await getCardsStats(now);

    const currentMonthStart = new Date(
      now.getFullYear(),
      now.getMonth(),
      1
    );

    const previousMonthStart = new Date(
      now.getFullYear(),
      now.getMonth() - 1,
      1
    );

    expect(mockBooksCountByDate).toHaveBeenNthCalledWith(
      1,
      currentMonthStart
    );

    expect(mockBooksCountByDate).toHaveBeenNthCalledWith(
      2,
      previousMonthStart,
      currentMonthStart
    );

    expect(mockGetCurrentMRevenue).toHaveBeenCalledWith(
      currentMonthStart
    );

    expect(mockGetPrevMRevenue).toHaveBeenCalledWith(
      previousMonthStart,
      currentMonthStart
    );
  });

  it("should throw an error if getting inventory statistics fails", async () => {
    const error = new Error("Inventory Error");

    mockBooksCount.mockRejectedValue(error);

    await expect(
      getCardsStats()
    ).rejects.toThrow(error);
  });

  it("should throw an error if getting revenue statistics fails", async () => {
    const error = new Error("Revenue Error");

    mockGetRevenue.mockRejectedValue(error);

    await expect(
      getCardsStats()
    ).rejects.toThrow(error);
  });
});
