import { Prisma } from "../../generated/prisma/client"
import { payWFawaterak } from "../../services/fawaterak/fawaterak.service"
import appError from "../../utils/errorClass"
import { responseStatus } from "../../utils/responseStatus"
import { fail, getPayableOrder } from "../Orders/helper/paymentValidation"
import { findOrderById } from "../Orders/order.repo"
import { createPayment, expirePendingPayments, findActivePendingPayment, getPaymentById } from "./Payment.repo"
import { paymentI, PaymentProvider } from "./Payment.type"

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
export const payOrderS =(provider: PaymentProvider)=>
 async (orderId: string,paymentMethodNumber: number,userId: string) => {

    const order = await getPayableOrder(orderId,userId)
  await expirePendingPayments(order.id);

 const existingPayment = await findActivePendingPayment(order.id);

  if(existingPayment)
  {
    const sameMethod =
  existingPayment.paymentMethod === paymentMethodNumber;

const sameProvider =
  existingPayment.provider === provider.name;

if (sameMethod && sameProvider) {
  return existingPayment;
}
   fail("You already have an active payment attempt", 409)
  }
  const result=await provider.createCharge(order,paymentMethodNumber)

  const paymentData: paymentI = {
    ...result,
    orderId: order.id,
    amount: order.totalPrice,
    provider: provider.name,
    paymentMethod: paymentMethodNumber,
    status: "PENDING",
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