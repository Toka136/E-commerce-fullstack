import axios from "axios";
import redis from "../../config/redis";
import { FawaterakTransactionPayload, FawaterakTransactionResponse } from "../../Types/fawaterakTypes";
import { Prisma } from "../../generated/prisma/client";
import { findOrderById, updateOrderPaymentStatus, updateOrderStatus } from "../../modules/Orders/order.repo";
import { changePaymentStatus, getPaymentByIntentKey } from "../../modules/Payment/Payment.repo";
import { int } from "zod";
import appError from "../../utils/errorClass";
import { responseStatus } from "../../utils/responseStatus";
import { prisma } from "../../config/prisma";
import { OrderWithRelations, PaymentProviderResult } from "../../modules/Orders/order.types";
import { prepareFawaterakPayload } from "../../modules/Orders/helper/prepareFawaterakPayload";

const TOKEN_CACHE_KEY = "fawaterak:access_token";

export const getFawaterakAccessToken = async () => {
  // 1. Check Redis first
  const cachedToken = await redis.get(TOKEN_CACHE_KEY);

  if (cachedToken) {
    return cachedToken;
  }

  // 2. Request new token
  const response = await axios.post(
    process.env.FAWATERAK_TOKEN_URL!,
    {
      grant_type: "client_credentials",
      client_id: process.env.FAWATERAK_CLIENT_ID,
      client_secret: process.env.FAWATERAK_CLIENT_SECRET,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );
  console.log("expires_in:", response.data.expires_in);

  const { access_token, expires_in } = response.data;

  // 3. Cache token in Redis
  // Keep a 60-second safety margin before expiration
  const ttl = Math.max(expires_in - 60, 1);

  await redis.set(TOKEN_CACHE_KEY, access_token, {
    ex: ttl,
  });

  return access_token;
};
export const getPaymentmethods=async()=>{
  const token=await getFawaterakAccessToken();
  const response=await axios.get(`${process.env.FAWATERAK_BASE_URL}getTrPaymentmethods`,{
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  })
  return response.data
}
export const createFawaterakTransaction = async (
  payload: FawaterakTransactionPayload
): Promise<FawaterakTransactionResponse> => {
  try {
    const token = await getFawaterakAccessToken();
    console.log(
  "Redirect URLs:",
  JSON.stringify(payload.redirectionUrls, null, 2)
);
    const response = await axios.post(
      `${process.env.FAWATERAK_BASE_URL}createTransaction`,
      payload,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("Fawaterak Error Status:", error.response?.status);
      console.error(
        "Fawaterak Error Response:",
        JSON.stringify(error.response?.data, null, 2)
      );
    }

    throw error;
  }
};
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
  const result = await createFawaterakTransaction(payload.returnedData);

    if (result.status !== "success") {
      throw new appError(
        "Failed to initiate payment",
        400,
        responseStatus.FAILED
      );
    }
    const expireDate =  payload.expireDate
    const returendData:PaymentProviderResult={
        intentKey:result.data.intent_key,
        expireDate
    }
 if ("payment_data" in result.data) {
  const paymentData = result.data.payment_data;

  if ("redirectTo" in paymentData) {
    returendData.paymentUrl = paymentData.redirectTo;
  }

  if ("systemReference" in paymentData) {
    returendData.systemReference = String(
      paymentData.systemReference
    );
  }

  if ("isoQr" in paymentData) {
    returendData.isoQr = paymentData.isoQr;
  }

  if ("referenceNumber" in paymentData) {
    returendData.referenceNumber = String(
      paymentData.referenceNumber
    );
  }
}
  console.log("result",result)
  
  
  
 return returendData

  }


