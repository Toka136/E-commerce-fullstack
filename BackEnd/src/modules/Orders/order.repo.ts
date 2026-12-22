import {prisma} from "../../config/prisma"
import { orderStatus, paymentStatus, Prisma } from "../../generated/prisma/client";
import { OrderI, orderQueryI } from "./order.types"
const MAX_PAGE_SIZE = 50

export const createOrder = async (
  order: OrderI,
  tx: Prisma.TransactionClient = prisma
) => {
  return await tx.order.create({
    data: {
      userId: order.userId,
      subtotal: order.subtotal,
      discountAmount: order.discountAmount,
      shippingCost: order.shippingCost,
      totalPrice: order.totalPrice,
      couponCode: order.couponCode?? null,
      couponId: order.couponId,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      orderStatus: order.orderStatus,
      idempotencyKey: order.idempotencyKey,

      orderItems: {
        create: order.orderItems,
      },

      orderShippingAddress: {
        create: order.orderShippingAddress,
      },
    },
    include: {
      orderItems: true,
      orderShippingAddress: true,
      user: true,
    },
  });
};
export const findOrderByIdempotencyKey=async(idempotencyKey:string,userId:string,tx:Prisma.TransactionClient=prisma)=>{
  return await tx.order.findUnique({where:{userId_idempotencyKey:{userId,idempotencyKey}},include:{orderItems:true,orderShippingAddress:true,user:true}})
}
export const getOrdersByUserId=async(userId:string,status?: orderStatus,skip: number = 0,pageSize: number = 10)=>{
  const take = Math.min(Math.max(pageSize, 1), MAX_PAGE_SIZE)
  const where = status ? { orderStatus: status,userId } : {userId}
     const [orders, totalCount]= await prisma.$transaction([
       prisma.order.findMany({
      where,
      orderBy: { createdAt: "desc" },
      include:{
        orderItems:true,
        orderShippingAddress:true
      },
    skip,
      take,
    }),
    prisma.order.count({ where }),
  ])
  return {
    orders,
    totalCount,
    totalPages: Math.ceil(totalCount / take),
  }
}
export const getOrdersCountByUserId=async(userId:string)=>{
    const orders= await prisma.order.findMany({
      where:{userId},
      orderBy: { createdAt: "desc" },
      include:{
        orderItems:true,
        orderShippingAddress:true
      }
    })
    return orders.length
}


export const getOrders = async (
  status?: orderStatus,
  skip: number = 0,
  pageSize: number = 10
) => {
  const take = Math.min(Math.max(pageSize, 1), MAX_PAGE_SIZE)
  const where = status ? { orderStatus: status } : {}
  console.log("where", where)
  console.log("take", take)
  console.log("skip", skip)

  const [orders, totalCount] = await prisma.$transaction([
    prisma.order.findMany({
      where,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      include: {
        orderItems: true,
        orderShippingAddress: true,
      },
      skip,
      take,
    }),
    prisma.order.count({ where }),
  ])

  return {
    orders,
    totalCount,
    totalPages: Math.ceil(totalCount / take),

  }
}
export const findOrderById=async(id:string,tx:Prisma.TransactionClient=prisma)=>{
    return await tx.order.findUnique({where:{id},include:{orderItems:true,orderShippingAddress:true,user:true}})
}
export const updateOrderStatus=async(id:string,orderStatus:orderStatus,tx:Prisma.TransactionClient=prisma)=>{
   return await tx.order.update({where:{id},data:{orderStatus:orderStatus}})
}
export const cancelOrder = async (
  id: string,
  tx: Prisma.TransactionClient = prisma
) => {
  return await tx.order.updateMany({
    where: {
      id,
      orderStatus: {
        notIn: ["DELIVERED", "CANCELLED"],
      },
    },
    data: {
      orderStatus: "CANCELLED",
    },
  });
};
export const updateOrderPaymentStatus=async(id:string,paymentStatus:paymentStatus,tx:Prisma.TransactionClient=prisma)=>{
  return await tx.order.update({where:{id},data:{paymentStatus:paymentStatus}})
}

export const getRevenue = async () => {
  const result = await prisma.order.aggregate({
    where: {
      paymentStatus: "COMPLETED",
    },
    _sum: {
      totalPrice: true,
    },
  });

  return result._sum.totalPrice ?? 0;
};
export const getCurrentMRevenue=async(startOfCurrentMonth:Date)=>{
    const result = await prisma.order.aggregate({
    where: {
      paymentStatus: "COMPLETED",
      createdAt:{gte:startOfCurrentMonth}
    },
    _sum: {
      totalPrice: true,
    },
  });

  return result._sum.totalPrice ?? 0;
    
}
export const getPrevMRevenue=async(startOfPreviousMonth:Date,endOfPreviousMonth:Date)=>{
    const result = await prisma.order.aggregate({
    where: {
      paymentStatus: "COMPLETED",
      createdAt:{gte:startOfPreviousMonth,lt:endOfPreviousMonth}
    },
    _sum: {
      totalPrice: true,
    },
  });

  return result._sum.totalPrice ?? 0;
}
export const getPendingRevenue = async () => {
  const result = await prisma.order.aggregate({
    where: {
      paymentStatus: "PENDING",
      orderStatus: {in:["PENDING","PROCESSING"]},
    },
    _sum: {
      totalPrice: true,
    },
  });

  return result._sum.totalPrice ?? 0;
};