import { NextFunction, Request, Response } from "express";
import { AsyncFunction } from "../Types/middleWareType";
declare const Wrapper: (asyncFunction: AsyncFunction) => (req: Request, res: Response, next: NextFunction) => void;
export default Wrapper;
//# sourceMappingURL=Wrapper.d.ts.map