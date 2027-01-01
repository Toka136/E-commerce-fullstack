import { MonthRanges } from "./utils/dateRanges";
export declare const getGrossRevenueStats: ({ startOfCurrentMonth, startOfPreviousMonth }: MonthRanges) => Promise<{
    growthPercentage: number;
    isPositiveTrend: boolean;
    grossRevenue: number;
    pendingRevenue: number;
}>;
export declare const getCatalogInventoryStats: ({ startOfCurrentMonth, startOfPreviousMonth }: MonthRanges) => Promise<{
    growthPercentage: number;
    isPositiveTrend: boolean;
    totalInventory: number;
    outOfStockTitles: number;
}>;
export declare const getCardsStats: (now?: Date) => Promise<{
    inventoryStats: {
        growthPercentage: number;
        isPositiveTrend: boolean;
        totalInventory: number;
        outOfStockTitles: number;
    };
    revenueStats: {
        growthPercentage: number;
        isPositiveTrend: boolean;
        grossRevenue: number;
        pendingRevenue: number;
    };
}>;
//# sourceMappingURL=admin.service.d.ts.map