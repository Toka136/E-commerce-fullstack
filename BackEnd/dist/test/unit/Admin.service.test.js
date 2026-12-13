"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
// =====================================
// Mock repository functions
// =====================================
const { mockBooksCount, mockBooksCountByDate, mockBooksCountWStock0, mockGetCurrentMRevenue, mockGetPendingRevenue, mockGetPrevMRevenue, mockGetRevenue, } = vitest_1.vi.hoisted(() => ({
    mockBooksCount: vitest_1.vi.fn(),
    mockBooksCountByDate: vitest_1.vi.fn(),
    mockBooksCountWStock0: vitest_1.vi.fn(),
    mockGetCurrentMRevenue: vitest_1.vi.fn(),
    mockGetPendingRevenue: vitest_1.vi.fn(),
    mockGetPrevMRevenue: vitest_1.vi.fn(),
    mockGetRevenue: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../modules/Books/book.repo", () => ({
    booksCount: mockBooksCount,
    booksCountByDate: mockBooksCountByDate,
    booksCountWStock0: mockBooksCountWStock0,
}));
vitest_1.vi.mock("../../modules/Orders/order.repo", () => ({
    getCurrentMRevenue: mockGetCurrentMRevenue,
    getPendingRevenue: mockGetPendingRevenue,
    getPrevMRevenue: mockGetPrevMRevenue,
    getRevenue: mockGetRevenue,
}));
const admin_service_1 = require("../../modules/Admin/admin.service");
// =====================================
// Test data
// =====================================
const startOfCurrentMonth = new Date("2026-12-01T00:00:00.000Z");
const startOfPreviousMonth = new Date("2026-11-01T00:00:00.000Z");
const endOfPreviousMonth = new Date("2026-11-30T23:59:59.000Z");
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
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
(0, vitest_1.afterEach)(() => {
    vitest_1.vi.useRealTimers();
});
// =====================================
// getGrossRevenueStats
// =====================================
(0, vitest_1.describe)("getGrossRevenueStats", () => {
    (0, vitest_1.it)("should return revenue statistics with positive growth", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetRevenue.mockResolvedValue(10000);
        mockGetCurrentMRevenue.mockResolvedValue(2000);
        mockGetPrevMRevenue.mockResolvedValue(1000);
        mockGetPendingRevenue.mockResolvedValue(500);
        const result = yield (0, admin_service_1.getGrossRevenueStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(result).toEqual({
            grossRevenue: 10000,
            growthPercentage: 100,
            isPositiveTrend: true,
            pendingRevenue: 500,
        });
    }));
    (0, vitest_1.it)("should return negative growth if current revenue is less than previous revenue", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCurrentMRevenue.mockResolvedValue(500);
        mockGetPrevMRevenue.mockResolvedValue(1000);
        const result = yield (0, admin_service_1.getGrossRevenueStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(result).toEqual({
            grossRevenue: 10000,
            growthPercentage: -50,
            isPositiveTrend: false,
            pendingRevenue: 500,
        });
    }));
    (0, vitest_1.it)("should return zero growth if current and previous revenue are equal", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCurrentMRevenue.mockResolvedValue(1000);
        mockGetPrevMRevenue.mockResolvedValue(1000);
        const result = yield (0, admin_service_1.getGrossRevenueStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(result.growthPercentage).toBe(0);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(true);
    }));
    (0, vitest_1.it)("should return 100% growth if previous revenue is zero and current revenue is positive", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCurrentMRevenue.mockResolvedValue(500);
        mockGetPrevMRevenue.mockResolvedValue(0);
        const result = yield (0, admin_service_1.getGrossRevenueStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(result.growthPercentage).toBe(100);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(true);
    }));
    (0, vitest_1.it)("should return zero growth if both current and previous revenue are zero", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCurrentMRevenue.mockResolvedValue(0);
        mockGetPrevMRevenue.mockResolvedValue(0);
        const result = yield (0, admin_service_1.getGrossRevenueStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(result.growthPercentage).toBe(0);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(true);
    }));
    (0, vitest_1.it)("should return 100% growth if previous revenue is negative and current revenue is positive", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCurrentMRevenue.mockResolvedValue(500);
        mockGetPrevMRevenue.mockResolvedValue(-100);
        const result = yield (0, admin_service_1.getGrossRevenueStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(result.growthPercentage).toBe(100);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(true);
    }));
    (0, vitest_1.it)("should round growth percentage to one decimal place", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCurrentMRevenue.mockResolvedValue(1100);
        mockGetPrevMRevenue.mockResolvedValue(3000);
        const result = yield (0, admin_service_1.getGrossRevenueStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(result.growthPercentage).toBe(-63.3);
    }));
    (0, vitest_1.it)("should call revenue repositories with the correct arguments", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, admin_service_1.getGrossRevenueStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(mockGetRevenue).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(mockGetCurrentMRevenue).toHaveBeenCalledWith(startOfCurrentMonth);
        (0, vitest_1.expect)(mockGetPrevMRevenue).toHaveBeenCalledWith(startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(mockGetPendingRevenue).toHaveBeenCalledOnce();
    }));
    (0, vitest_1.it)("should throw an error if getting gross revenue fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockGetRevenue.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getGrossRevenueStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth)).rejects.toThrow("Database Error");
    }));
    (0, vitest_1.it)("should throw an error if getting current month revenue fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Current Revenue Error");
        mockGetCurrentMRevenue.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getGrossRevenueStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth)).rejects.toThrow("Current Revenue Error");
    }));
    (0, vitest_1.it)("should throw an error if getting previous month revenue fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Previous Revenue Error");
        mockGetPrevMRevenue.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getGrossRevenueStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth)).rejects.toThrow("Previous Revenue Error");
    }));
    (0, vitest_1.it)("should throw an error if getting pending revenue fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Pending Revenue Error");
        mockGetPendingRevenue.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getGrossRevenueStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth)).rejects.toThrow("Pending Revenue Error");
    }));
});
// =====================================
// getCatalogInventoryStats
// =====================================
(0, vitest_1.describe)("getCatalogInventoryStats", () => {
    (0, vitest_1.it)("should return inventory statistics with positive growth", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBooksCount.mockResolvedValue(100);
        mockBooksCountByDate
            .mockResolvedValueOnce(20)
            .mockResolvedValueOnce(10);
        mockBooksCountWStock0.mockResolvedValue(5);
        const result = yield (0, admin_service_1.getCatalogInventoryStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(result).toEqual({
            totalInventory: 100,
            growthPercentage: 100,
            isPositiveTrend: true,
            outOfStockTitles: 5,
        });
    }));
    (0, vitest_1.it)("should return negative growth if current month count is less than previous month count", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBooksCountByDate
            .mockResolvedValueOnce(5)
            .mockResolvedValueOnce(10);
        const result = yield (0, admin_service_1.getCatalogInventoryStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(result.growthPercentage).toBe(-50);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(false);
    }));
    (0, vitest_1.it)("should return zero growth if current and previous counts are equal", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBooksCountByDate
            .mockResolvedValueOnce(10)
            .mockResolvedValueOnce(10);
        const result = yield (0, admin_service_1.getCatalogInventoryStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(result.growthPercentage).toBe(0);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(true);
    }));
    (0, vitest_1.it)("should return 100% growth if previous count is zero and current count is positive", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBooksCountByDate
            .mockResolvedValueOnce(10)
            .mockResolvedValueOnce(0);
        const result = yield (0, admin_service_1.getCatalogInventoryStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(result.growthPercentage).toBe(100);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(true);
    }));
    (0, vitest_1.it)("should return zero growth if both current and previous counts are zero", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBooksCountByDate
            .mockResolvedValueOnce(0)
            .mockResolvedValueOnce(0);
        const result = yield (0, admin_service_1.getCatalogInventoryStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(result.growthPercentage).toBe(0);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(true);
    }));
    (0, vitest_1.it)("should round growth percentage to one decimal place", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBooksCountByDate
            .mockResolvedValueOnce(11)
            .mockResolvedValueOnce(30);
        const result = yield (0, admin_service_1.getCatalogInventoryStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(result.growthPercentage).toBe(-63.3);
    }));
    (0, vitest_1.it)("should call books repositories with the correct arguments", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, admin_service_1.getCatalogInventoryStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(mockBooksCount).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(mockBooksCountByDate).toHaveBeenNthCalledWith(1, startOfCurrentMonth);
        (0, vitest_1.expect)(mockBooksCountByDate).toHaveBeenNthCalledWith(2, startOfPreviousMonth, endOfPreviousMonth);
        (0, vitest_1.expect)(mockBooksCountWStock0).toHaveBeenCalledOnce();
    }));
    (0, vitest_1.it)("should throw an error if getting total books count fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Books Count Error");
        mockBooksCount.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getCatalogInventoryStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth)).rejects.toThrow("Books Count Error");
    }));
    (0, vitest_1.it)("should throw an error if getting books count by date fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Books Date Count Error");
        mockBooksCountByDate.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getCatalogInventoryStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth)).rejects.toThrow("Books Date Count Error");
    }));
    (0, vitest_1.it)("should throw an error if getting out of stock count fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Out Of Stock Error");
        mockBooksCountWStock0.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getCatalogInventoryStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth)).rejects.toThrow("Out Of Stock Error");
    }));
});
// =====================================
// getCardsS
// =====================================
(0, vitest_1.describe)("getCardsS", () => {
    (0, vitest_1.it)("should return inventory and revenue statistics", () => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield (0, admin_service_1.getCardsS)();
        (0, vitest_1.expect)(result).toEqual({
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
    }));
    (0, vitest_1.it)("should calculate and pass the correct date ranges to repositories", () => __awaiter(void 0, void 0, void 0, function* () {
        vitest_1.vi.useFakeTimers();
        vitest_1.vi.setSystemTime(new Date("2026-12-08T12:00:00.000Z"));
        yield (0, admin_service_1.getCardsS)();
        const currentMonthStart = new Date(2026, 11, 1);
        const previousMonthStart = new Date(2026, 10, 1);
        const previousMonthEnd = new Date(2026, 11, 0, 23, 59, 59);
        (0, vitest_1.expect)(mockBooksCountByDate).toHaveBeenNthCalledWith(1, currentMonthStart);
        (0, vitest_1.expect)(mockBooksCountByDate).toHaveBeenNthCalledWith(2, previousMonthStart, previousMonthEnd);
        (0, vitest_1.expect)(mockGetCurrentMRevenue).toHaveBeenCalledWith(currentMonthStart);
        (0, vitest_1.expect)(mockGetPrevMRevenue).toHaveBeenCalledWith(previousMonthStart, previousMonthEnd);
    }));
    (0, vitest_1.it)("should throw an error if getting inventory statistics fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Inventory Error");
        mockBooksCount.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getCardsS)()).rejects.toThrow("Inventory Error");
    }));
    (0, vitest_1.it)("should throw an error if getting revenue statistics fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Revenue Error");
        mockGetRevenue.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getCardsS)()).rejects.toThrow("Revenue Error");
    }));
});
//# sourceMappingURL=Admin.service.test.js.map