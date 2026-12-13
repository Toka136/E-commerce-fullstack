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
exports.getCardsS = exports.getCatalogInventoryStats = exports.getGrossRevenueStats = void 0;
const client_1 = require("../../generated/prisma/client");
const book_repo_1 = require("../Books/book.repo");
const order_repo_1 = require("../Orders/order.repo");
const getGrossRevenueStats = (startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth) => __awaiter(void 0, void 0, void 0, function* () {
    const [grossRevenue, currentMonthRevenue, previousMonthRevenue, pendingRevenue] = yield Promise.all([
        (0, order_repo_1.getRevenue)(),
        (0, order_repo_1.getCurrentMRevenue)(startOfCurrentMonth),
        (0, order_repo_1.getPrevMRevenue)(startOfPreviousMonth, endOfPreviousMonth),
        (0, order_repo_1.getPendingRevenue)()
    ]);
    const current = new client_1.Prisma.Decimal(currentMonthRevenue);
    const previous = new client_1.Prisma.Decimal(previousMonthRevenue);
    let growthRate = new client_1.Prisma.Decimal(0);
    if (previous.greaterThan(0)) {
        growthRate = current
            .minus(previous)
            .dividedBy(previous)
            .times(100);
    }
    else if (current.greaterThan(0)) {
        growthRate = new client_1.Prisma.Decimal(100);
    }
    return {
        grossRevenue: Number(grossRevenue),
        growthPercentage: Number(growthRate.toFixed(1)),
        isPositiveTrend: growthRate.greaterThanOrEqualTo(0),
        pendingRevenue: Number(pendingRevenue),
    };
});
exports.getGrossRevenueStats = getGrossRevenueStats;
const getCatalogInventoryStats = (startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth) => __awaiter(void 0, void 0, void 0, function* () {
    const [totalBooks, currentMonthCount, previousMonthCount, outOfStockCount] = yield Promise.all([
        (0, book_repo_1.booksCount)(),
        (0, book_repo_1.booksCountByDate)(startOfCurrentMonth),
        (0, book_repo_1.booksCountByDate)(startOfPreviousMonth, endOfPreviousMonth),
        (0, book_repo_1.booksCountWStock0)()
    ]);
    let growthRate = 0;
    if (previousMonthCount > 0) {
        growthRate = ((currentMonthCount - previousMonthCount) / previousMonthCount) * 100;
    }
    else if (currentMonthCount > 0) {
        growthRate = 100;
    }
    return {
        totalInventory: totalBooks,
        growthPercentage: Number(growthRate.toFixed(1)),
        isPositiveTrend: growthRate >= 0,
        outOfStockTitles: outOfStockCount
    };
});
exports.getCatalogInventoryStats = getCatalogInventoryStats;
const getCardsS = () => __awaiter(void 0, void 0, void 0, function* () {
    const now = new Date();
    const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfPreviousMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfPreviousMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
    const inventoryStats = yield (0, exports.getCatalogInventoryStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
    const revenueStats = yield (0, exports.getGrossRevenueStats)(startOfCurrentMonth, startOfPreviousMonth, endOfPreviousMonth);
    return {
        inventoryStats,
        revenueStats
    };
});
exports.getCardsS = getCardsS;
//# sourceMappingURL=admin.service.js.map