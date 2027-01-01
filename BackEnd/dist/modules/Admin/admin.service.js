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
exports.getCardsStats = exports.getCatalogInventoryStats = exports.getGrossRevenueStats = void 0;
const book_repo_1 = require("../Books/book.repo");
const order_repo_1 = require("../Orders/order.repo");
const dateRanges_1 = require("./utils/dateRanges");
const stats_1 = require("./utils/stats");
const getGrossRevenueStats = (_a) => __awaiter(void 0, [_a], void 0, function* ({ startOfCurrentMonth, startOfPreviousMonth }) {
    const [gross, current, previous, pending] = yield Promise.all([
        (0, order_repo_1.getRevenue)(),
        (0, order_repo_1.getCurrentMRevenue)(startOfCurrentMonth),
        (0, order_repo_1.getPrevMRevenue)(startOfPreviousMonth, startOfCurrentMonth),
        (0, order_repo_1.getPendingRevenue)(),
    ]);
    return Object.assign({ grossRevenue: Number(gross), pendingRevenue: Number(pending) }, (0, stats_1.calcGrowth)(Number(current), Number(previous)));
});
exports.getGrossRevenueStats = getGrossRevenueStats;
const getCatalogInventoryStats = (_a) => __awaiter(void 0, [_a], void 0, function* ({ startOfCurrentMonth, startOfPreviousMonth }) {
    const [total, current, previous, outOfStock] = yield Promise.all([
        (0, book_repo_1.booksCount)(),
        (0, book_repo_1.booksCountByDate)(startOfCurrentMonth),
        (0, book_repo_1.booksCountByDate)(startOfPreviousMonth, startOfCurrentMonth),
        (0, book_repo_1.booksCountWStock0)(),
    ]);
    return Object.assign({ totalInventory: total, outOfStockTitles: outOfStock }, (0, stats_1.calcGrowth)(current, previous));
});
exports.getCatalogInventoryStats = getCatalogInventoryStats;
const getCardsStats = (...args_1) => __awaiter(void 0, [...args_1], void 0, function* (now = new Date()) {
    const ranges = (0, dateRanges_1.getMonthRanges)(now);
    const [inventoryStats, revenueStats] = yield Promise.all([
        (0, exports.getCatalogInventoryStats)(ranges),
        (0, exports.getGrossRevenueStats)(ranges),
    ]);
    return { inventoryStats, revenueStats };
});
exports.getCardsStats = getCardsStats;
//# sourceMappingURL=admin.service.js.map