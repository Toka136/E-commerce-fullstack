export interface CardsSummary {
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
}
export declare const dummyCardsData: CardsSummary;
//# sourceMappingURL=Admin.controller.test.d.ts.map