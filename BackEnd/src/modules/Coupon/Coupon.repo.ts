import {prisma} from "../../config/prisma"
import { Prisma } from "../../generated/prisma/client"
import { addCouponParams, editCouponParams } from "./Coupon.types"
const MAX_PAGE_SIZE=50
export const addCoupon=async(coupon:addCouponParams)=>{
    return await prisma.coupon.create({data:coupon})
}
export const getCouponByCode=async(code:string)=>{
    return await prisma.coupon.findUnique({where:{code}})
}
export const getCouponById=async(couponId:string,tx:Prisma.TransactionClient=prisma)=>{
    return await tx.coupon.findUnique({where:{id:couponId}})
}
export const getCoupons=async(skip:number=1,pageSize:number=10,isActive:string)=>{
  const where = isActive === "all"
    ? {}
    : { isActive: isActive === "true" }
  const take = Math.min(Math.max(pageSize, 1), MAX_PAGE_SIZE)
    const[coupons,totalCount]= await prisma.$transaction([
        prisma.coupon.findMany({
            where,
            skip,
            take
        }),
        prisma.coupon.count({where})
    ])
    return {
        coupons,
        totalCount,
        totalPages:Math.ceil(totalCount/take)
    }
}
export const editCoupon=async(couponId:string,coupon:editCouponParams)=>{
    return await prisma.coupon.update({where:{id:couponId},data:coupon})
    
}
export const decrementCouponUses=async(couponId:string,tx:Prisma.TransactionClient)=>{
    return await tx.coupon.update({where:{id:couponId,useCount:{gt:0}},data:{useCount:{decrement:1}}})
}
export const deleteCoupon=async(couponId:string)=>{
    return await prisma.coupon.delete({where:{id:couponId}})
}
export const deactivateCoupon=async(couponId:string)=>{
    return await prisma.coupon.update({where:{id:couponId},data:{isActive:false}})
}
export const activateCoupon=async(couponId:string)=>{
    return await prisma.coupon.update({where:{id:couponId},data:{isActive:true}})
}
export const useCoupon = async (
  couponId: string,
  tx: Prisma.TransactionClient
) => {
  const coupon = await tx.coupon.findUnique({
    where: { id: couponId },
    select: { maxUses: true },
  });

  if (!coupon) return null;

  const result = await tx.coupon.updateMany({
    where: {
      id: couponId,
      isActive: true,
      useCount: {
        lt: coupon.maxUses,
      },
    },
    data: {
      useCount: {
        increment: 1,
      },
    },
  });

  if (result.count === 0) return null;

  return tx.coupon.findUnique({
    where: { id: couponId },
  });
};

