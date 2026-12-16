import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { Prisma } from "../../generated/prisma/client";

// =====================================
// Mock repository functions
// =====================================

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

vi.mock("../../modules/Orders/order.repo", () => ({
  getCurrentMRevenue: mockGetCurrentMRevenue,
  getPendingRevenue: mockGetPendingRevenue,
  getPrevMRevenue: mockGetPrevMRevenue,
  getRevenue: mockGetRevenue,
}));

import {
  getCatalogInventoryStats,
  getGrossRevenueStats,
  getCardsS,
} from "../../modules/Admin/admin.service";

// =====================================
// Test data
// =====================================

const startOfCurrentMonth = new Date("2026-12-01T00:00:00.000Z");
const startOfPreviousMonth = new Date("2026-11-01T00:00:00.000Z");
const endOfPreviousMonth = new Date("2026-11-30T23:59:59.000Z");

beforeEach(() => {
  vi.clearAllMocks();

  // Books repository defaults
  mockBooksCount.mockResolvedValue(100);
  mockBooksCountByDate.mockResolvedValue(10);
  mockBooksCountWStock0.mockResolvedValue(5);

  // Orders repository defaults
  mockGetRevenue.mockResolvedValue(10000);
  mockGetCurrentMRevenue.mockResolvedValue(2000);
  mockGetPrevMRevenue.mockResolvedValue(1000);
  mockGetPendingRevenue.mockResolvedValue(500);
});

afterEach(() => {
  vi.useRealTimers();
});

// =====================================
// getGrossRevenueStats
// =====================================

describe("getGrossRevenueStats", () => {
  it("should return revenue statistics with positive growth", async () => {
    mockGetRevenue.mockResolvedValue(10000);
    mockGetCurrentMRevenue.mockResolvedValue(2000);
    mockGetPrevMRevenue.mockResolvedValue(1000);
    mockGetPendingRevenue.mockResolvedValue(500);

    const result = await getGrossRevenueStats(
      startOfCurrentMonth,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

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

    const result = await getGrossRevenueStats(
      startOfCurrentMonth,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

    expect(result).toEqual({
      grossRevenue: 10000,
      growthPercentage: -50,
      isPositiveTrend: false,
      pendingRevenue: 500,
    });
  });

  it("should return zero growth if current and previous revenue are equal", async () => {
    mockGetCurrentMRevenue.mockResolvedValue(1000);
    mockGetPrevMRevenue.mockResolvedValue(1000);

    const result = await getGrossRevenueStats(
      startOfCurrentMonth,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

    expect(result.growthPercentage).toBe(0);
    expect(result.isPositiveTrend).toBe(true);
  });

  it("should return 100% growth if previous revenue is zero and current revenue is positive", async () => {
    mockGetCurrentMRevenue.mockResolvedValue(500);
    mockGetPrevMRevenue.mockResolvedValue(0);

    const result = await getGrossRevenueStats(
      startOfCurrentMonth,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

    expect(result.growthPercentage).toBe(100);
    expect(result.isPositiveTrend).toBe(true);
  });

  it("should return zero growth if both current and previous revenue are zero", async () => {
    mockGetCurrentMRevenue.mockResolvedValue(0);
    mockGetPrevMRevenue.mockResolvedValue(0);

    const result = await getGrossRevenueStats(
      startOfCurrentMonth,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

    expect(result.growthPercentage).toBe(0);
    expect(result.isPositiveTrend).toBe(true);
  });

  it("should return 100% growth if previous revenue is negative and current revenue is positive", async () => {
    mockGetCurrentMRevenue.mockResolvedValue(500);
    mockGetPrevMRevenue.mockResolvedValue(-100);

    const result = await getGrossRevenueStats(
      startOfCurrentMonth,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

    expect(result.growthPercentage).toBe(100);
    expect(result.isPositiveTrend).toBe(true);
  });

  it("should round growth percentage to one decimal place", async () => {
    mockGetCurrentMRevenue.mockResolvedValue(1100);
    mockGetPrevMRevenue.mockResolvedValue(3000);

    const result = await getGrossRevenueStats(
      startOfCurrentMonth,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

    expect(result.growthPercentage).toBe(-63.3);
  });

  it("should call revenue repositories with the correct arguments", async () => {
    await getGrossRevenueStats(
      startOfCurrentMonth,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

    expect(mockGetRevenue).toHaveBeenCalledOnce();

    expect(mockGetCurrentMRevenue).toHaveBeenCalledWith(
      startOfCurrentMonth
    );

    expect(mockGetPrevMRevenue).toHaveBeenCalledWith(
      startOfPreviousMonth,
      endOfPreviousMonth
    );

    expect(mockGetPendingRevenue).toHaveBeenCalledOnce();
  });

  it("should throw an error if getting gross revenue fails", async () => {
    const error = new Error("Database Error");

    mockGetRevenue.mockRejectedValue(error);

    await expect(
      getGrossRevenueStats(
        startOfCurrentMonth,
        startOfPreviousMonth,
        endOfPreviousMonth
      )
    ).rejects.toThrow("Database Error");
  });

  it("should throw an error if getting current month revenue fails", async () => {
    const error = new Error("Current Revenue Error");

    mockGetCurrentMRevenue.mockRejectedValue(error);

    await expect(
      getGrossRevenueStats(
        startOfCurrentMonth,
        startOfPreviousMonth,
        endOfPreviousMonth
      )
    ).rejects.toThrow("Current Revenue Error");
  });

  it("should throw an error if getting previous month revenue fails", async () => {
    const error = new Error("Previous Revenue Error");

    mockGetPrevMRevenue.mockRejectedValue(error);

    await expect(
      getGrossRevenueStats(
        startOfCurrentMonth,
        startOfPreviousMonth,
        endOfPreviousMonth
      )
    ).rejects.toThrow("Previous Revenue Error");
  });

  it("should throw an error if getting pending revenue fails", async () => {
    const error = new Error("Pending Revenue Error");

    mockGetPendingRevenue.mockRejectedValue(error);

    await expect(
      getGrossRevenueStats(
        startOfCurrentMonth,
        startOfPreviousMonth,
        endOfPreviousMonth
      )
    ).rejects.toThrow("Pending Revenue Error");
  });
});

// =====================================
// getCatalogInventoryStats
// =====================================

describe("getCatalogInventoryStats", () => {
  it("should return inventory statistics with positive growth", async () => {
    mockBooksCount.mockResolvedValue(100);
    mockBooksCountByDate
      .mockResolvedValueOnce(20)
      .mockResolvedValueOnce(10);
    mockBooksCountWStock0.mockResolvedValue(5);

    const result = await getCatalogInventoryStats(
      startOfCurrentMonth,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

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

    const result = await getCatalogInventoryStats(
      startOfCurrentMonth,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

    expect(result.growthPercentage).toBe(-50);
    expect(result.isPositiveTrend).toBe(false);
  });

  it("should return zero growth if current and previous counts are equal", async () => {
    mockBooksCountByDate
      .mockResolvedValueOnce(10)
      .mockResolvedValueOnce(10);

    const result = await getCatalogInventoryStats(
      startOfCurrentMonth,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

    expect(result.growthPercentage).toBe(0);
    expect(result.isPositiveTrend).toBe(true);
  });

  it("should return 100% growth if previous count is zero and current count is positive", async () => {
    mockBooksCountByDate
      .mockResolvedValueOnce(10)
      .mockResolvedValueOnce(0);

    const result = await getCatalogInventoryStats(
      startOfCurrentMonth,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

    expect(result.growthPercentage).toBe(100);
    expect(result.isPositiveTrend).toBe(true);
  });

  it("should return zero growth if both current and previous counts are zero", async () => {
    mockBooksCountByDate
      .mockResolvedValueOnce(0)
      .mockResolvedValueOnce(0);

    const result = await getCatalogInventoryStats(
      startOfCurrentMonth,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

    expect(result.growthPercentage).toBe(0);
    expect(result.isPositiveTrend).toBe(true);
  });

  it("should round growth percentage to one decimal place", async () => {
    mockBooksCountByDate
      .mockResolvedValueOnce(11)
      .mockResolvedValueOnce(30);

    const result = await getCatalogInventoryStats(
      startOfCurrentMonth,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

    expect(result.growthPercentage).toBe(-63.3);
  });

  it("should call books repositories with the correct arguments", async () => {
    await getCatalogInventoryStats(
      startOfCurrentMonth,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

    expect(mockBooksCount).toHaveBeenCalledOnce();

    expect(mockBooksCountByDate).toHaveBeenNthCalledWith(
      1,
      startOfCurrentMonth
    );

    expect(mockBooksCountByDate).toHaveBeenNthCalledWith(
      2,
      startOfPreviousMonth,
      endOfPreviousMonth
    );

    expect(mockBooksCountWStock0).toHaveBeenCalledOnce();
  });

  it("should throw an error if getting total books count fails", async () => {
    const error = new Error("Books Count Error");

    mockBooksCount.mockRejectedValue(error);

    await expect(
      getCatalogInventoryStats(
        startOfCurrentMonth,
        startOfPreviousMonth,
        endOfPreviousMonth
      )
    ).rejects.toThrow("Books Count Error");
  });

  it("should throw an error if getting books count by date fails", async () => {
    const error = new Error("Books Date Count Error");

    mockBooksCountByDate.mockRejectedValue(error);

    await expect(
      getCatalogInventoryStats(
        startOfCurrentMonth,
        startOfPreviousMonth,
        endOfPreviousMonth
      )
    ).rejects.toThrow("Books Date Count Error");
  });

  it("should throw an error if getting out of stock count fails", async () => {
    const error = new Error("Out Of Stock Error");

    mockBooksCountWStock0.mockRejectedValue(error);

    await expect(
      getCatalogInventoryStats(
        startOfCurrentMonth,
        startOfPreviousMonth,
        endOfPreviousMonth
      )
    ).rejects.toThrow("Out Of Stock Error");
  });
});

// =====================================
// getCardsS
// =====================================

describe("getCardsS", () => {
  it("should return inventory and revenue statistics", async () => {
    const result = await getCardsS();

    expect(result).toEqual({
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
    });
  });

  it("should calculate and pass the correct date ranges to repositories", async () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date("2026-12-08T12:00:00.000Z"));

    await getCardsS();

    const currentMonthStart = new Date(2026, 11, 1);
    const previousMonthStart = new Date(2026, 10, 1);
    const previousMonthEnd = new Date(2026, 11, 0, 23, 59, 59);

    expect(mockBooksCountByDate).toHaveBeenNthCalledWith(
      1,
      currentMonthStart
    );

    expect(mockBooksCountByDate).toHaveBeenNthCalledWith(
      2,
      previousMonthStart,
      previousMonthEnd
    );

    expect(mockGetCurrentMRevenue).toHaveBeenCalledWith(
      currentMonthStart
    );

    expect(mockGetPrevMRevenue).toHaveBeenCalledWith(
      previousMonthStart,
      previousMonthEnd
    );
  });

  it("should throw an error if getting inventory statistics fails", async () => {
    const error = new Error("Inventory Error");

    mockBooksCount.mockRejectedValue(error);

    await expect(getCardsS()).rejects.toThrow("Inventory Error");
  });

  it("should throw an error if getting revenue statistics fails", async () => {
    const error = new Error("Revenue Error");

    mockGetRevenue.mockRejectedValue(error);

    await expect(getCardsS()).rejects.toThrow("Revenue Error");
  });
});