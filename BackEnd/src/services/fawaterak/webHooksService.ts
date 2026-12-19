
import { findOrderById, updateOrderPaymentStatus, updateOrderStatus } from "../../modules/Orders/order.repo";
import { changePaymentStatus, getPaymentByIntentKey } from "../../modules/Payment/Payment.repo";
import appError from "../../utils/errorClass";
import { responseStatus } from "../../utils/responseStatus";
import { prisma } from "../../config/prisma";
const HANDLED_STATUSES = [
  "COMPLETED",
  "REFUND_PENDING",
  "REFUND_REQUESTED",
  "REFUNDED",
  "REFUND_FAILED",
];
export const paidWebHookS = async (
  orderId: string,
  transactionKey: string,
  orderAmount: number,
  transaction_id:number,

) => {
  const result= await prisma.$transaction(async (transaction) => {
    console.log("orderIdFawaterak",orderId)
        await transaction.$queryRaw`SELECT id FROM "Order" WHERE id = ${orderId} FOR UPDATE`;
    // 1. Find Order
    const order = await findOrderById(orderId, transaction);

    if (!order) {
      throw new appError(
        "Order Not Found",
        404,
        responseStatus.FAILED
      );
    }

    // 2. Find Payment
    const payment = await getPaymentByIntentKey(
      transactionKey,
      transaction
    );

    if (!payment || payment.orderId !== orderId) {
      throw new appError(
        "Payment Not Found",
        404,
        responseStatus.FAILED
      );
    }

    // 3. Idempotency Check
     if (HANDLED_STATUSES.includes(payment.status)) {
      return { order, payment, shouldRefund: false };
    }
     // 4. Validate Amount
    const expectedAmount = Math.round(
      Number(order.totalPrice) * 100
    );

    const receivedAmount = Math.round(orderAmount * 100);

    const paymentAmount = Math.round(
      Number(payment.amount) * 100
    );
       if (
      expectedAmount !== receivedAmount ||
      paymentAmount !== receivedAmount
    ) {
      throw new appError(
        "Order Amount Not Matched",
        400,
        responseStatus.FAILED
      );
    }
    if (order.paymentStatus === "COMPLETED") {
      await changePaymentStatus(
        payment.intentKey!,
        "REFUND_PENDING", 
        transaction,
        transaction_id,
      );
  return { order, payment, shouldRefund: true };
   }

    // 5. Update Order & Payment
    await updateOrderPaymentStatus(
      order.id,
      "COMPLETED",
      transaction
    );

    await updateOrderStatus(
      order.id,
      "PROCESSING",
      transaction
    );

    await changePaymentStatus(
      payment.intentKey!,
      "COMPLETED",
      transaction,
      transaction_id,
    );

     return { order, payment, shouldRefund: false };
  });
  if (result.shouldRefund) {
    // await processRefund(result.payment.intentKey!);
  }

  return result.order;

};

export const failedWebHookS = async (
  orderId: string,
  transactionKey: string,
  orderAmount: number,
  transaction_id:number
) => {
  return await prisma.$transaction(async (transaction) => {
    console.log("orderIdFawaterak",orderId)
    await transaction.$queryRaw`SELECT id FROM "Order" WHERE id = ${orderId} FOR UPDATE`;
    // 1. Find Order
    const order = await findOrderById(orderId, transaction);

    if (!order) {
      throw new appError(
        "Order Not Found",
        404,
        responseStatus.FAILED
      );
    }

    // 2. Find Payment
    const payment = await getPaymentByIntentKey(
      transactionKey,
      transaction
    );

    if (!payment || payment.orderId !== orderId) {
      throw new appError(
        "Payment Not Found",
        404,
        responseStatus.FAILED
      );
    }

    // 3. Idempotency Check
    if (payment.status === "COMPLETED") {
      return order;
    }
    if (order.paymentStatus === "COMPLETED") {
  return order;
}

    // 4. Validate Amount
    const expectedAmount = Math.round(
      Number(order.totalPrice) * 100
    );

    const receivedAmount = Math.round(orderAmount * 100);

    const paymentAmount = Math.round(
      Number(payment.amount) * 100
    );

    if (
      expectedAmount !== receivedAmount ||
      paymentAmount !== receivedAmount
    ) {
      throw new appError(
        "Order Amount Not Matched",
        400,
        responseStatus.FAILED
      );
    }

    // 5. Update Order & Payment
    // await updateOrderPaymentStatus(
    //   order.id,
    //   "FAILED",
    //   transaction
    // );

    await updateOrderStatus(
      order.id,
      "PENDING",
      transaction
    );

    await changePaymentStatus(
      payment.intentKey!,
      "FAILED",
      transaction,
      transaction_id,
    );

    return order;
  });
};