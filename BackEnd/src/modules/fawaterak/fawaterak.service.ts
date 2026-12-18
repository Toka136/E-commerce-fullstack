import { createFawaterakTransaction } from "../../services/fawaterak/fawaterak.service";
import appError from "../../utils/errorClass";
import { responseStatus } from "../../utils/responseStatus";
import { prepareFawaterakPayload } from "../Orders/helper/prepareFawaterakPayload";
import { OrderWithRelations, PaymentProviderResult } from "../Orders/order.types";



export async function payWFawaterak(order: OrderWithRelations, paymentMethodNumber: number){
     const allowedPaymentMethods = [2, 3, 4];
  console.log("paymentMethodNumber", paymentMethodNumber);
if (!allowedPaymentMethods.includes(paymentMethodNumber)) {
  throw new appError(
    "Invalid payment method",
    400,
    responseStatus.FAILED
  );
}
    const payload = prepareFawaterakPayload(
    order,
    paymentMethodNumber
  );
  const result = await createFawaterakTransaction(payload);

    if (result.status !== "success") {
      throw new appError(
        "Failed to initiate payment",
        400,
        responseStatus.FAILED
      );
    }
    const expireDate =  new Date(Date.now() + 15 * 60* 1000);
    const returendData:PaymentProviderResult={
        intentKey:result.data.intent_key,
        expireDate
    }
    if (
    "payment_data" in result.data &&
    "redirectTo" in result.data.payment_data
  ) {
    returendData.paymentUrl =
      result.data.payment_data.redirectTo;
  }

    if (
    "payment_data" in result.data &&
    "systemReference" in result.data.payment_data
  ) {
    returendData.systemReference = String(
      result.data.payment_data.systemReference
    );

    returendData.isoQr = result.data.payment_data.isoQr;
  }

  
  
  
 return returendData

  }