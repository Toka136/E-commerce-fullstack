import { booksCount, booksCountByDate, booksCountWStock0 } from "../Books/book.repo";

import { getCurrentMRevenue, getPendingRevenue, getPrevMRevenue, getRevenue } from "../Orders/order.repo";
import { getMonthRanges, MonthRanges } from "./utils/dateRanges";
import { calcGrowth } from "./utils/stats";


export const getGrossRevenueStats = async ({ startOfCurrentMonth, startOfPreviousMonth }: MonthRanges) => {
  const [gross, current, previous, pending] = await Promise.all([
    getRevenue(),
    getCurrentMRevenue(startOfCurrentMonth),
    getPrevMRevenue(startOfPreviousMonth, startOfCurrentMonth),
    getPendingRevenue(),
  ])

  return {
    grossRevenue: Number(gross),
    pendingRevenue: Number(pending),
    ...calcGrowth(Number(current), Number(previous)),
  }
}

export const getCatalogInventoryStats = async ({ startOfCurrentMonth, startOfPreviousMonth }: MonthRanges) => {
  const [total, current, previous, outOfStock] = await Promise.all([
    booksCount(),
    booksCountByDate(startOfCurrentMonth),
    booksCountByDate(startOfPreviousMonth, startOfCurrentMonth),
    booksCountWStock0(),
  ])

  return {
    totalInventory: total,
    outOfStockTitles: outOfStock,
    ...calcGrowth(current, previous),
  }
}

export const getCardsStats = async (now = new Date()) => {
  const ranges = getMonthRanges(now)
  const [inventoryStats, revenueStats] = await Promise.all([
    getCatalogInventoryStats(ranges),
    getGrossRevenueStats(ranges),
  ])
  return { inventoryStats, revenueStats }
}
