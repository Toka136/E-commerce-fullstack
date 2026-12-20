import { NextFunction ,Request,Response} from "express";
import { AsyncFunction } from "../Types/middleWareType";
const Wrapper = (fn: AsyncFunction) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await fn(req, res, next)
    } catch (err) {
      next(err)
    }
  }
export default  Wrapper