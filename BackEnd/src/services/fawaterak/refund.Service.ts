import axios from "axios";
import { RefundParams } from "./fawaterak.types";
import { getFawaterakAccessToken } from "./fawaterak.service";

export const createFawaterakRefund = async ({
  refundId,
  amount,
  reason,
  comment,
}: RefundParams) => {
     const token = await getFawaterakAccessToken();
  const { data } = await axios.post(
    `${process.env.FAWATERAK_BASE_URL}/refund/create`,
    {
      refund_type: "0",
      refund_id: refundId,
      reason,
      refundable_amount: amount,
      comment,
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      timeout: 15000,
    }
  );

  return data;
};