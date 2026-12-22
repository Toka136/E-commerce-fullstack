import cloudinary from "../config/cloudinaryconfig"
import { uploadToCloudinary } from "./uploadToCloudinary"

export const uploadImage = async (file: Express.Multer.File, folder: string) => {
  const img = await uploadToCloudinary(file.buffer, folder)
  return { url: img.secure_url, publicId: img.public_id }
}

export const deleteImage = async (publicId?: string | null) => {
  if (!publicId) return
  try {
    await cloudinary.uploader.destroy(publicId)
  } catch (err) {
    console.error("Failed to delete image:", publicId, err)
  }
}