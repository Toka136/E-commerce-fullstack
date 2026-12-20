import { loginBody, UserData } from "./Auth.types";
export declare const S_register: (data: UserData, file?: Express.Multer.File) => Promise<{
    newUser: {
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
    };
}>;
export declare const S_login: (user: loginBody) => Promise<{
    accessToken: string;
    refreshToken: string;
    newUser: {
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
    };
}>;
export declare const S_refreshToken: (token: string) => Promise<{
    accessToken: string;
    refreshToken: string;
    newUser: {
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
    };
}>;
//# sourceMappingURL=Auth.service.d.ts.map