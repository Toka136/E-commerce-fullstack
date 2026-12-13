import { NextFunction, Request, Response } from "express";
export type AsyncFunction = (req: Request, res: Response, next: NextFunction) => Promise<void>;
export type userInfo = {
    id: string;
    email: string;
    role: string;
};
declare global {
    namespace Express {
        interface Request {
            user?: userInfo;
        }
    }
}
export {};
//# sourceMappingURL=middleWareType.d.ts.map