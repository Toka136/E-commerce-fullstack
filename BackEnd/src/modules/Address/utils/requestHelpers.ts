import { Request,Response } from "express"
import appError from "../../../utils/errorClass"
import { responseStatus } from "../../../utils/responseStatus"
export const getUserId = (req: Request) => {
  const id = req.user?.id
  if (!id) throw new appError("You are not logged in", 401, responseStatus.FAILED)
  return id
}
export const getParam = (req: Request, name: string) => {
  const raw = req.params[name]
  const value = Array.isArray(raw) ? raw[0] : raw
  if (!value) throw new appError(`${name} is required`, 400, responseStatus.FAILED)
  return value
}
export const sendSuccess = (res: Response, message: string, data?: unknown, status = 200) =>
  res.status(status).json({ status: "success", message, data })