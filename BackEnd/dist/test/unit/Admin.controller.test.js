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
exports.dummyCardsData = void 0;
const vitest_1 = require("vitest");
const admin_controller_1 = require("../../modules/Admin/admin.controller");
const { mockGetCardsS } = vitest_1.vi.hoisted(() => ({
    mockGetCardsS: vitest_1.vi.fn()
}));
vitest_1.vi.mock("../../modules/Admin/admin.service", () => ({
    getCardsS: mockGetCardsS
}));
exports.dummyCardsData = {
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
const createMocks = () => {
    const req = {};
    const res = {
        status: vitest_1.vi.fn().mockReturnThis(),
        json: vitest_1.vi.fn().mockReturnThis(),
    };
    const next = vitest_1.vi.fn();
    return { req, res, next };
};
(0, vitest_1.beforeEach)(() => {
    vitest_1.vi.clearAllMocks();
});
(0, vitest_1.describe)(" get cards", () => {
    (0, vitest_1.it)("should get cards successfully", () => __awaiter(void 0, void 0, void 0, function* () {
        mockGetCardsS.mockResolvedValue(exports.dummyCardsData);
        const { req, res, next } = createMocks();
        yield (0, admin_controller_1.getCards)(req, res, next);
        (0, vitest_1.expect)(mockGetCardsS).toHaveBeenCalledOnce();
        (0, vitest_1.expect)(res.status).toHaveBeenCalledWith(200);
        (0, vitest_1.expect)(res.json).toHaveBeenCalledWith({
            status: "success",
            message: "Cards Found Successfully",
            data: exports.dummyCardsData,
        });
        (0, vitest_1.expect)(next).not.toHaveBeenCalled();
    }));
    (0, vitest_1.it)("should pass service error to next", () => __awaiter(void 0, void 0, void 0, function* () {
        const error = new Error("Database Error");
        mockGetCardsS.mockRejectedValue(error);
        const { req, res, next } = createMocks();
        yield (0, admin_controller_1.getCards)(req, res, next);
        (0, vitest_1.expect)(next).toHaveBeenCalledWith(error);
    }));
});
//# sourceMappingURL=Admin.controller.test.js.map