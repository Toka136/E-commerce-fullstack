import { NextFunction,Request,Response } from "express";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getCards } from "../../modules/Admin/admin.controller";

const {mockGetCardsS}=vi.hoisted(()=>({
    mockGetCardsS:vi.fn()
}))
vi.mock("../../modules/Admin/admin.service",()=>({
    getCardsS:mockGetCardsS
}))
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

export const dummyCardsData: CardsSummary = {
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
const createMocks=()=>{
    const req={}as unknown as Request
     
    const res = {
        status:vi.fn().mockReturnThis(),
        json: vi.fn().mockReturnThis(),
      } as unknown as Response;
       const next = vi.fn() as unknown as NextFunction;
return { req, res, next };
}
beforeEach(() => {
  vi.clearAllMocks();
});
describe(" get cards",()=>{
    it("should get cards successfully",async()=>{
        mockGetCardsS.mockResolvedValue(dummyCardsData)
        const {req,res,next}=createMocks()
        await getCards(req,res,next)
        expect(mockGetCardsS).toHaveBeenCalledOnce()
        expect(res.status).toHaveBeenCalledWith(200);
        
            expect(res.json).toHaveBeenCalledWith({
              status: "success",
              message: "Cards Found Successfully",
              data: dummyCardsData,
            });
        
            expect(next).not.toHaveBeenCalled();
    })
     it("should pass service error to next", async () => {
        const error = new Error("Database Error");
        mockGetCardsS.mockRejectedValue(error);
    
        const { req, res, next } = createMocks();
    
        await getCards(req, res, next);
    
        expect(next).toHaveBeenCalledWith(error);
      });
})