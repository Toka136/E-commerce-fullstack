"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.editCouponSchema = exports.addCouponSchema = void 0;
const z = __importStar(require("zod"));
exports.addCouponSchema = z
    .object({
    code: z.string().min(3),
    type: z.enum(["FIXED", "PERCENTAGE"]).optional().default("FIXED"),
    discount: z.number().min(1),
    minAmount: z.number().min(1).optional(),
    maxAmount: z.number().min(1).optional(),
    startDate: z.coerce.date(),
    endDate: z.coerce.date(),
    maxUsesPerUser: z.number().min(1).optional(),
    isActive: z.boolean().optional(),
})
    .superRefine((data, ctx) => {
    if (data.type === "PERCENTAGE" && data.discount > 90) {
        ctx.addIssue({
            code: "custom",
            path: ["discount"],
            message: "Percentage discount cannot exceed 90%",
        });
    }
    if (data.endDate <= data.startDate) {
        ctx.addIssue({
            code: "custom",
            path: ["endDate"],
            message: "End date must be after start date",
        });
    }
});
//   =====================================================
exports.editCouponSchema = z
    .object({
    type: z.enum(["FIXED", "PERCENTAGE"]).optional(),
    discount: z.number().min(1).optional(),
    minAmount: z.number().min(1).optional(),
    maxAmount: z.number().min(1).optional(),
    startDate: z.coerce.date().optional(),
    endDate: z.coerce.date().optional(),
    maxUsesPerUser: z.number().min(1).optional(),
    isActive: z.boolean().optional(),
})
    .refine((data) => Object.values(data).some((value) => value !== undefined), { message: "At least one field must be provided" });
//# sourceMappingURL=Coupon.validation.js.map