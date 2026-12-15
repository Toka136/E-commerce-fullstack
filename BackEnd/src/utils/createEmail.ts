import { createEmailVerificationS } from "../modules/EmailVerification/emailVerification.service";
import { SendEmailS } from "./sendEmail";

export async function createEmail (userId:string,userEmail:string){
    const rawToken= await createEmailVerificationS(userId)
  const verificationUrl =
  `${process.env.FRONTEND_URL}verify-email?token=${rawToken}`;
  const emailTemp=`<p>Please click the link below to verify your email address:</p>
  <a href="${verificationUrl}">${verificationUrl}</a>`
  await SendEmailS(userEmail,"Verify Your Email",emailTemp)
}