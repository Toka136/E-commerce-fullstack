import * as z from "zod";
export declare const addBookSchema: z.ZodObject<{
    title: z.ZodString;
    author: z.ZodString;
    description: z.ZodString;
    price: z.ZodCoercedNumber<unknown>;
    stock: z.ZodCoercedNumber<unknown>;
    image: z.ZodOptional<z.ZodString>;
    slug: z.ZodString;
    pages: z.ZodCoercedNumber<unknown>;
}, z.core.$strip>;
export declare const updateBookSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodOptional<z.ZodString>;
    author: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    price: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    stock: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    image: z.ZodOptional<z.ZodString>;
    coverImage: z.ZodOptional<z.ZodString>;
    slug: z.ZodOptional<z.ZodString>;
    pages: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
//# sourceMappingURL=book.validation.d.ts.map