import { Response } from "express";
const base = { httpOnly: true, secure: true, sameSite: "none" as const }
export const setAuthCookies = (res: Response, t: { accessToken: string; refreshToken: string }) => {
  res.cookie("accessToken", t.accessToken, { ...base, maxAge: 15 * 60 * 1000 })
  res.cookie("refreshToken", t.refreshToken, { ...base, maxAge: 7 * 24 * 60 * 60 * 1000 })
}