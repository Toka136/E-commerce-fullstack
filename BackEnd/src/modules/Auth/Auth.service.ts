import appError from "../../utils/errorClass"
import jwt from "jsonwebtoken"
import { responseStatus } from "../../utils/responseStatus"
import { TokenCreation } from "../../utils/tokenCreation"
import { findUser, R_register } from "./Auth.repo"
import { loginBody, UserData } from "./Auth.types"
import bcrypt from "bcrypt"
import { uploadToCloudinary } from "../../utils/uploadToCloudinary"
import cloudinary from "../../config/cloudinaryconfig"

import { createEmail } from "../../utils/createEmail"
import { hashPassword, issueTokens } from "./utils/authUtils"
import { deleteImage, uploadImage } from "../../utils/imageStorage"


export const S_register = async (data: UserData, file?: Express.Multer.File) => {
  if (await findUser(data.email)) {
    throw new appError("User Already Exists", 400, responseStatus.FAILED)
  }

  const password = await hashPassword(data.password)
   const image = file ? await uploadImage(file, "users") : undefined

  try {
    const newUser = await R_register({ ...data, password,  ...(image && { image: image.url, imagePublicId: image.publicId }), })
    await createEmail(newUser.id, newUser.email)
    return { newUser }
  } catch (err) {
    await deleteImage(image?.publicId)
    throw err
  }
}
export const S_login=async(user:loginBody)=>{
    const existUser=await findUser(user.email)
    if(!existUser){
        throw new appError("Invalid Credentials",400,responseStatus.FAILED)
    }
    
    const checkPass=await bcrypt.compare(user.password,existUser.password)
    if(!checkPass){
        throw new appError("Invalid Credentials",400,responseStatus.FAILED)
    }
    if(existUser.verified===false){
       await createEmail(existUser.id,existUser.email)
        throw new appError("Your email is not verified. A new verification email has been sent. Please check your inbox",400,responseStatus.FAILED)
    }
    return { newUser: existUser, ...issueTokens(existUser) }
}
export const S_refreshToken=async(token:string)=>{
    if(!token){
        throw new appError("Refresh Token Not Found",400,responseStatus.FAILED)
    }
      const decode=await jwt.verify(token,process.env.JWT_SECRET_KEY as string)
      if(typeof decode!=="object" || !decode){
          throw new appError("Invalid Token",400,responseStatus.FAILED)
      }
      const user=await findUser(decode.email)
      if(!user){
          throw new appError("User Not Found",400,responseStatus.FAILED)
      }
     return { newUser: user, ...issueTokens(user) }
    
   
}