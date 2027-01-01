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
const { mockGetCardsStats, mockSendSuccess, } = vitest_1.vi.hoisted(() => ({
    mockGetCardsStats: vitest_1.vi.fn(),
    mockSendSuccess: vitest_1.vi.fn(),
}));
vitest_1.vi.mock("../../modules/Admin/admin.service", () => ({
    getCardsStats: mockGetCardsStats,
}));
vitest_1.vi.mock("../../modules/Address/utils/requestHelpers", () => ({
    sendSuccess: mockSendSuccess,
}));
const admin_controller_1 = require("../../modules/Admin/admin.controller");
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
    const req = {};
    const res = {};
    return { req, res };
};
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
    mockGetCardsStats.mockResolvedValue(dummyCardsData);
});
// =====================================
// getCards
// =====================================
(0, vitest_1.describe)("getCards", () => {
    (0, vitest_1.it)("should get cards successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks();
        yield (0, admin_controller_1.getCards)(req, res, vitest_1.vi.fn());
        (0, vitest_1.expect)(mockGetCardsStats).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(mockSendSuccess).toHaveBeenCalledWith(res, "Cards Found Successfully", dummyCardsData);
    }));
    (0, vitest_1.it)("should throw error if service fails", () => __awaiter(void 0, void 0, void 0, function* () {
        const { req, res } = createMocks();
        const error = new Error("Database Error");
        mockGetCardsStats.mockRejectedValue(error);
        yield (0, vitest_1.expect)((0, admin_controller_1.getCards)(req, res, vitest_1.vi.fn())).rejects.toThrow(error);
        (0, vitest_1.expect)(mockSendSuccess).not.toHaveBeenCalled();
    }));
});
//# sourceMappingURL=Admin.controller.test.js.map