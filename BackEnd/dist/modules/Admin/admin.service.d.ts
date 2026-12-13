export declare const getGrossRevenueStats: (startOfCurrentMonth: Date, startOfPreviousMonth: Date, endOfPreviousMonth: Date) => Promise<{
    grossRevenue: number;
    growthPercentage: number;
    isPositiveTrend: boolean;
    pendingRevenue: number;
}>;
export declare const getCatalogInventoryStats: (startOfCurrentMonth: Date, startOfPreviousMonth: Date, endOfPreviousMonth: Date) => Promise<{
    totalInventory: number;
    growthPercentage: number;
    isPositiveTrend: boolean;
    outOfStockTitles: number;
}>;
export declare const getCardsS: () => Promise<{
    inventoryStats: {
        totalInventory: number;
        growthPercentage: number;
        isPositiveTrend: boolean;
        outOfStockTitles: number;
    };
    revenueStats: {
        grossRevenue: number;
        growthPercentage: number;
        isPositiveTrend: boolean;
        pendingRevenue: number;
    };
}>;
//# sourceMappingURL=admin.service.d.ts.map