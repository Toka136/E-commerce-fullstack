import * as z from "zod";
export declare const loginSchema: z.ZodObject<{
    email: z.ZodEmail;
    password: z.ZodString;
}, z.core.$strip>;
export declare const registerSchema: z.ZodObject<{
    userName: z.ZodString;
    email: z.ZodEmail;
    password: z.ZodString;
    phoneNumber: z.ZodString;
    role: z.ZodOptional<z.ZodEnum<{
        user: "user";
        admin: "admin";
    }>>;
}, z.core.$strip>;
//# sourceMappingURL=Auth.validation.d.ts.map