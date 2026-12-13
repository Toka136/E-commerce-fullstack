import { NextFunction, Request, Response } from "express";
export declare const C_register: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const C_login: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const C_logout: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const C_refreshToken: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const C_authMe: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=Auth.controller.d.ts.map