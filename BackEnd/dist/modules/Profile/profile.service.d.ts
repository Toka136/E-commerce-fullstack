import { updateProfileI } from "./profile.types";
export declare const getUserProfileS: (userId: string) => Promise<{
    ordersCount: number;
    wishListItemsCount: number | undefined;
    email?: string;
    id?: string;
    role?: import("../../generated/prisma/enums").userRole;
    userName?: string;
    phoneNumber?: string | null;
    password?: string;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date;
}>;
export declare const updateUserProfileS: (userId: string, updateData: updateProfileI, file?: Express.Multer.File) => Promise<{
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
//# sourceMappingURL=profile.service.d.ts.map