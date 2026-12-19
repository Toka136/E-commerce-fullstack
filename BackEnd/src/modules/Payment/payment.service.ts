import { Prisma } from "../../generated/prisma/client"
import { payWFawaterak } from "../../services/fawaterak/fawaterak.service"
import appError from "../../utils/errorClass"
import { responseStatus } from "../../utils/responseStatus"
import { findOrderById } from "../Orders/order.repo"
import { createPayment, expirePendingPayments, findActivePendingPayment, getPaymentById } from "./Payment.repo"
import { paymentI } from "./Payment.type"

export const getPaymentDetailsS=async(userId:string,paymentId:string)=>{
    const payment=await getPaymentById(paymentId)
    if(!payment){
       throw new appError("Payment not found",404,responseStatus.FAILED)
    }
    const order=await findOrderById(payment.orderId)
    if(!order){
        throw new appError("Order not found",404,responseStatus.FAILED)
    }
    if(order.userId!==userId){
        throw new appError("You are not authorized to access this payment",403,responseStatus.FAILED)
    }
    return payment
}
export const payOrderS = async (
  orderId: string,
  paymentMethodNumber: number,
  userId: string,
  provider?:string
) => {

  const order = await findOrderById(orderId);
  if(!order){
    throw new appError("Order Not Found",404,responseStatus.FAILED)
  }
  if(order.userId!==userId){
    throw new appError("You are not authorized to view this order",403,responseStatus.FAILED)
  }
  if(order.paymentMethod!=="ONLINE"){
    throw new appError("Payment method is not online",400,responseStatus.FAILED)
  }
  if(order.paymentStatus==="COMPLETED"){
    throw new appError("Order is already paid",400,responseStatus.FAILED)
  }
  if(order.orderStatus==="CANCELLED"){
    throw new appError("Order is already cancelled",400,responseStatus.FAILED)
  }
  if(order.orderStatus==="DELIVERED"){
    throw new appError("Order is already delivered",400,responseStatus.FAILED)
  }
     const selectedProvider = provider ?? "FAWATERAK";

if (selectedProvider !== "FAWATERAK") {
  throw new appError(
    "Unsupported payment provider",
    400,
    responseStatus.FAILED
  );
}
  await expirePendingPayments(order.id);

 const existingPayment = await findActivePendingPayment(order.id);



  if(existingPayment)
  {
    const sameMethod =
  existingPayment.paymentMethod === paymentMethodNumber;

const sameProvider =
  existingPayment.provider === selectedProvider;

if (sameMethod && sameProvider) {
  return existingPayment;
}
    throw new appError(
  "You already have an active payment attempt. Please wait until it expires before trying another payment method.",
  409,
  responseStatus.FAILED
);
  }
  const result=await payWFawaterak(order,paymentMethodNumber)

  const paymentData: paymentI = {
    orderId: order.id,
    amount: order.totalPrice,
    provider: selectedProvider,
    paymentMethod: paymentMethodNumber,
    status: "PENDING",
    ...result
  };
   try {
      return await createPayment(paymentData);
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
        const existing = await findActivePendingPayment(order.id);
        if (existing) return existing;
      }
      throw e;
    }

};