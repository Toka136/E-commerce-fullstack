import appError from "../../../utils/errorClass";
import { responseStatus } from "../../../utils/responseStatus";
import { findOrderById } from "../order.repo";

export const fail = (msg: string, code: number): never => {
  throw new appError(msg, code, responseStatus.FAILED);
};

export const getPayableOrder = async (orderId: string, userId: string) => {
  const order = (await findOrderById(orderId)) ?? fail("Order Not Found", 404);

  if (order.userId !== userId) fail("You are not authorized to pay this order", 403);
  if (order.paymentMethod !== "ONLINE") fail("Payment method is not online", 400);
  if (order.paymentStatus === "COMPLETED") fail("Order is already paid", 400);
  if (order.orderStatus === "CANCELLED") fail("Order is already cancelled", 400);
  if (order.orderStatus === "DELIVERED") fail("Order is already delivered", 400);

  return order;
};