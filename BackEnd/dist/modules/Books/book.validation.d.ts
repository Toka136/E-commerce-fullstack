import * as z from "zod";
export declare const addBookSchema: z.ZodObject<{
    title: z.ZodString;
    author: z.ZodString;
    description: z.ZodString;
    price: z.ZodNumber;
    stock: z.ZodNumber;
    image: z.ZodOptional<z.ZodString>;
    category: z.ZodString;
    pages: z.ZodNumber;
}, z.core.$strip>;
//# sourceMappingURL=book.validation.d.ts.map