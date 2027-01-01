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
vitest_1.vi.mock("../../modules/Admin/revenu.repo", () => ({
    getCurrentMRevenue: mockGetCurrentMRevenue,
    getPendingRevenue: mockGetPendingRevenue,
    getPrevMRevenue: mockGetPrevMRevenue,
    getRevenue: mockGetRevenue,
}));
const admin_service_1 = require("../../modules/Admin/admin.service");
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
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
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
(0, vitest_1.describe)("getGrossRevenueStats", () => {
    (0, vitest_1.it)("should return revenue statistics with positive growth", () => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield (0, admin_service_1.getGrossRevenueStats)(monthRanges);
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
        const result = yield (0, admin_service_1.getGrossRevenueStats)(monthRanges);
        (0, vitest_1.expect)(result.growthPercentage).toBe(-50);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(false);
    }));
    (0, vitest_1.it)("should return zero growth if current and previous revenue are equal", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCurrentMRevenue.mockResolvedValue(1000);
        mockGetPrevMRevenue.mockResolvedValue(1000);
        const result = yield (0, admin_service_1.getGrossRevenueStats)(monthRanges);
        (0, vitest_1.expect)(result.growthPercentage).toBe(0);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(true);
    }));
    (0, vitest_1.it)("should return 100% growth if previous revenue is zero and current revenue is positive", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCurrentMRevenue.mockResolvedValue(500);
        mockGetPrevMRevenue.mockResolvedValue(0);
        const result = yield (0, admin_service_1.getGrossRevenueStats)(monthRanges);
        (0, vitest_1.expect)(result.growthPercentage).toBe(100);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(true);
    }));
    (0, vitest_1.it)("should return zero growth if both current and previous revenue are zero", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCurrentMRevenue.mockResolvedValue(0);
        mockGetPrevMRevenue.mockResolvedValue(0);
        const result = yield (0, admin_service_1.getGrossRevenueStats)(monthRanges);
        (0, vitest_1.expect)(result.growthPercentage).toBe(0);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(true);
    }));
    (0, vitest_1.it)("should convert revenue values to numbers", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetRevenue.mockResolvedValue("10000");
        mockGetCurrentMRevenue.mockResolvedValue("2000");
        mockGetPrevMRevenue.mockResolvedValue("1000");
        mockGetPendingRevenue.mockResolvedValue("500");
        const result = yield (0, admin_service_1.getGrossRevenueStats)(monthRanges);
        (0, vitest_1.expect)(result.grossRevenue).toBe(10000);
        (0, vitest_1.expect)(result.pendingRevenue).toBe(500);
    }));
    (0, vitest_1.it)("should call revenue repositories with the correct arguments", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, admin_service_1.getGrossRevenueStats)(monthRanges);
        (0, vitest_1.expect)(mockGetRevenue).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(mockGetCurrentMRevenue).toHaveBeenCalledWith(startOfCurrentMonth);
        (0, vitest_1.expect)(mockGetPrevMRevenue).toHaveBeenCalledWith(startOfPreviousMonth, startOfCurrentMonth);
        (0, vitest_1.expect)(mockGetPendingRevenue).toHaveBeenCalledOnce();
    }));
    (0, vitest_1.it)("should throw an error if getting gross revenue fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockGetRevenue.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getGrossRevenueStats)(monthRanges)).rejects.toThrow(error);
    }));
    (0, vitest_1.it)("should throw an error if getting current month revenue fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Current Revenue Error");
        mockGetCurrentMRevenue.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getGrossRevenueStats)(monthRanges)).rejects.toThrow(error);
    }));
    (0, vitest_1.it)("should throw an error if getting previous month revenue fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Previous Revenue Error");
        mockGetPrevMRevenue.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getGrossRevenueStats)(monthRanges)).rejects.toThrow(error);
    }));
    (0, vitest_1.it)("should throw an error if getting pending revenue fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Pending Revenue Error");
        mockGetPendingRevenue.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getGrossRevenueStats)(monthRanges)).rejects.toThrow(error);
    }));
});
// =====================================
// getCatalogInventoryStats
// =====================================
(0, vitest_1.describe)("getCatalogInventoryStats", () => {
    (0, vitest_1.it)("should return inventory statistics with positive growth", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBooksCountByDate
            .mockResolvedValueOnce(20)
            .mockResolvedValueOnce(10);
        const result = yield (0, admin_service_1.getCatalogInventoryStats)(monthRanges);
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
        const result = yield (0, admin_service_1.getCatalogInventoryStats)(monthRanges);
        (0, vitest_1.expect)(result.growthPercentage).toBe(-50);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(false);
    }));
    (0, vitest_1.it)("should return zero growth if current and previous counts are equal", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBooksCountByDate
            .mockResolvedValueOnce(10)
            .mockResolvedValueOnce(10);
        const result = yield (0, admin_service_1.getCatalogInventoryStats)(monthRanges);
        (0, vitest_1.expect)(result.growthPercentage).toBe(0);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(true);
    }));
    (0, vitest_1.it)("should return 100% growth if previous count is zero and current count is positive", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBooksCountByDate
            .mockResolvedValueOnce(10)
            .mockResolvedValueOnce(0);
        const result = yield (0, admin_service_1.getCatalogInventoryStats)(monthRanges);
        (0, vitest_1.expect)(result.growthPercentage).toBe(100);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(true);
    }));
    (0, vitest_1.it)("should return zero growth if both current and previous counts are zero", () => __awaiter(void 0, void 0, void 0, function* () {
        mockBooksCountByDate
            .mockResolvedValueOnce(0)
            .mockResolvedValueOnce(0);
        const result = yield (0, admin_service_1.getCatalogInventoryStats)(monthRanges);
        (0, vitest_1.expect)(result.growthPercentage).toBe(0);
        (0, vitest_1.expect)(result.isPositiveTrend).toBe(true);
    }));
    (0, vitest_1.it)("should call books repositories with the correct arguments", () => __awaiter(void 0, void 0, void 0, function* () {
        yield (0, admin_service_1.getCatalogInventoryStats)(monthRanges);
        (0, vitest_1.expect)(mockBooksCount).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(mockBooksCountByDate).toHaveBeenNthCalledWith(1, startOfCurrentMonth);
        (0, vitest_1.expect)(mockBooksCountByDate).toHaveBeenNthCalledWith(2, startOfPreviousMonth, startOfCurrentMonth);
        (0, vitest_1.expect)(mockBooksCountWStock0).toHaveBeenCalledOnce();
    }));
    (0, vitest_1.it)("should throw an error if getting total books count fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Books Count Error");
        mockBooksCount.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getCatalogInventoryStats)(monthRanges)).rejects.toThrow(error);
    }));
    (0, vitest_1.it)("should throw an error if getting books count by date fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Books Date Count Error");
        mockBooksCountByDate.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getCatalogInventoryStats)(monthRanges)).rejects.toThrow(error);
    }));
    (0, vitest_1.it)("should throw an error if getting out of stock count fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Out Of Stock Error");
        mockBooksCountWStock0.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getCatalogInventoryStats)(monthRanges)).rejects.toThrow(error);
    }));
});
// =====================================
// getCardsStats
// =====================================
(0, vitest_1.describe)("getCardsStats", () => {
    (0, vitest_1.it)("should return inventory and revenue statistics", () => __awaiter(void 0, void 0, void 0, function* () {
        const result = yield (0, admin_service_1.getCardsStats)();
        (0, vitest_1.expect)(result).toEqual(dummyCardsData);
    }));
    (0, vitest_1.it)("should pass the correct date ranges to repositories", () => __awaiter(void 0, void 0, void 0, function* () {
        const now = new Date("2026-12-08T12:00:00.000Z");
        yield (0, admin_service_1.getCardsStats)(now);
        const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const previousMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        (0, vitest_1.expect)(mockBooksCountByDate).toHaveBeenNthCalledWith(1, currentMonthStart);
        (0, vitest_1.expect)(mockBooksCountByDate).toHaveBeenNthCalledWith(2, previousMonthStart, currentMonthStart);
        (0, vitest_1.expect)(mockGetCurrentMRevenue).toHaveBeenCalledWith(currentMonthStart);
        (0, vitest_1.expect)(mockGetPrevMRevenue).toHaveBeenCalledWith(previousMonthStart, currentMonthStart);
    }));
    (0, vitest_1.it)("should throw an error if getting inventory statistics fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Inventory Error");
        mockBooksCount.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getCardsStats)()).rejects.toThrow(error);
    }));
    (0, vitest_1.it)("should throw an error if getting revenue statistics fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Revenue Error");
        mockGetRevenue.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_service_1.getCardsStats)()).rejects.toThrow(error);
    }));
});
//# sourceMappingURL=Admin.service.test.js.map