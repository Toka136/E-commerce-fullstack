import { updateProfileI } from "./profile.types";
export declare const getUserProfile: (userId: string) => Promise<{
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
export declare const updateUserProfile: (userId: string, updateData: updateProfileI) => Promise<{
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
export declare const verifyUser: (userId: string) => Promise<{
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
export declare const updatePassword: (userId: string, password: string) => Promise<{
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
//# sourceMappingURL=profile.repo.d.ts.map