import { prisma } from "../../config/prisma";

export const createEmailVerification=async( userId:string,tokenHash:string)=>{
  const expiresAt=new Date(Date.now() + 15 * 60 * 1000)
 return await prisma.emailVerification.upsert({
    where: {
        userId: userId
    },
    update: {
        tokenHash,
        expiresAt
    },
    create: {
        userId: userId,
        tokenHash,
        expiresAt
    }
});
 
}
export const findVerificationToken = async (
  tokenHash: string
) => {
  return await prisma.emailVerification.findUnique({
    where: { tokenHash },
  });
};