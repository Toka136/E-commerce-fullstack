import * as z from "zod";
export declare const addSchema: z.ZodObject<{
    title: z.ZodString;
    city: z.ZodString;
    addressLine1: z.ZodString;
    addressLine2: z.ZodOptional<z.ZodString>;
    state: z.ZodString;
    country: z.ZodString;
    postalCode: z.ZodString;
    mobile: z.ZodString;
    isDefault: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const updateSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    city: z.ZodOptional<z.ZodString>;
    addressLine1: z.ZodOptional<z.ZodString>;
    addressLine2: z.ZodOptional<z.ZodString>;
    state: z.ZodOptional<z.ZodString>;
    country: z.ZodOptional<z.ZodString>;
    postalCode: z.ZodOptional<z.ZodString>;
    mobile: z.ZodOptional<z.ZodString>;
    isDefault: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
//# sourceMappingURL=Address.validation.d.ts.map