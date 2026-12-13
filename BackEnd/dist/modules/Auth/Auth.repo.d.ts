import { UserData } from "./Auth.types";
export declare const R_register: (newUser: UserData) => Promise<{
    email: string;
    id: string;
    role: import("../../generated/prisma/enums").userRole;
    userName: string;
    phoneNumber: string | null;
    password: string;
    image: string | null;
    imagePublicId: string | null;
    verified: boolean;
    lastActiveAt: Date;
}>;
export declare const findUser: (email: string) => Promise<{
    email: string;
    id: string;
    role: import("../../generated/prisma/enums").userRole;
    userName: string;
    phoneNumber: string | null;
    password: string;
    image: string | null;
    imagePublicId: string | null;
    verified: boolean;
    lastActiveAt: Date;
} | null>;
//# sourceMappingURL=Auth.repo.d.ts.map