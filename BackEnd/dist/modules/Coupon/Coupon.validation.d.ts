import * as z from "zod";
export declare const addCouponSchema: z.ZodObject<{
    code: z.ZodString;
    type: z.ZodDefault<z.ZodOptional<z.ZodEnum<{
        FIXED: "FIXED";
        PERCENTAGE: "PERCENTAGE";
    }>>>;
    discount: z.ZodNumber;
    minAmount: z.ZodOptional<z.ZodNumber>;
    maxAmount: z.ZodOptional<z.ZodNumber>;
    startDate: z.ZodCoercedDate<unknown>;
    endDate: z.ZodCoercedDate<unknown>;
    maxUsesPerUser: z.ZodOptional<z.ZodNumber>;
    isActive: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const editCouponSchema: z.ZodObject<{
    type: z.ZodOptional<z.ZodEnum<{
        FIXED: "FIXED";
        PERCENTAGE: "PERCENTAGE";
    }>>;
    discount: z.ZodOptional<z.ZodNumber>;
    minAmount: z.ZodOptional<z.ZodNumber>;
    maxAmount: z.ZodOptional<z.ZodNumber>;
    startDate: z.ZodOptional<z.ZodCoercedDate<unknown>>;
    endDate: z.ZodOptional<z.ZodCoercedDate<unknown>>;
    maxUsesPerUser: z.ZodOptional<z.ZodNumber>;
    isActive: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
//# sourceMappingURL=Coupon.validation.d.ts.map