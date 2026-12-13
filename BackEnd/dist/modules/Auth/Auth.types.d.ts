import { JwtPayload } from "jsonwebtoken";
export interface UserData {
    userName: string;
    email: string;
    password: string;
    role?: string;
    image?: string;
    imagePublicId?: string;
    phoneNumber?: string;
}
export interface loginBody {
    email: string;
    password: string;
}
export interface authResponse {
    newUser: UserData;
    accessToken: string;
    refreshToken: string;
}
export interface CusomtJwtPayload extends JwtPayload {
    email: string;
    id: string;
    role: string;
}
//# sourceMappingURL=Auth.types.d.ts.map