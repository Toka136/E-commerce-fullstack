import * as z from "zod";
export declare const orderStatusSchema: z.ZodObject<{
    status: z.ZodEnum<{
        pending: "pending";
        processing: "processing";
        shipped: "shipped";
        delivered: "delivered";
        cancelled: "cancelled";
    }>;
}, z.core.$strip>;
export declare const orderCreationSchema: z.ZodObject<{
    paymentMethod: z.ZodEnum<{
        COD: "COD";
        ONLINE: "ONLINE";
    }>;
    address: z.ZodObject<{
        addressLine1: z.ZodString;
        addressLine2: z.ZodOptional<z.ZodString>;
        city: z.ZodString;
        state: z.ZodString;
        country: z.ZodString;
        postalCode: z.ZodString;
        mobile: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
//# sourceMappingURL=orders.Validation.d.ts.map