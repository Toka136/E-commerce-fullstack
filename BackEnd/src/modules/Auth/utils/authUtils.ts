import bcrypt from "bcrypt"
import { uploadToCloudinary } from "../../../utils/uploadToCloudinary"
import { TokenCreation } from "../../../utils/tokenCreation"

export const hashPassword = (password: string) => bcrypt.hash(password, 10)

export const uploadUserImage = async (file: Express.Multer.File) => {
  const img = await uploadToCloudinary(file.buffer, "users")
  return { image: img.secure_url, imagePublicId: img.public_id }
}
export const issueTokens = (u: { id: string; email: string; role: string }) => {
  const payload = { id: u.id, email: u.email, role: u.role }
  return {
    accessToken: TokenCreation(payload, "15m"),
    refreshToken: TokenCreation(payload, "7d"),
  }
}