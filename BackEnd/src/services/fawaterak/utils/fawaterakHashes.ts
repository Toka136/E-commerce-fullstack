import crypto from "crypto";

interface FawaterakWebhookData {
    hashKey: string;
  invoice_id: number | string;
  invoice_key: string;
  payment_method: string;
}
interface FawaterakFailedWebhookData {
  hashKey: string;
  transaction_id: number | string;
  transaction_key: string;
  payment_method: string;
}

import { verifySignature } from "./fawaterakSignature";

export const verifyPaidWebhook = (data: FawaterakWebhookData): boolean =>
  verifySignature(
    `InvoiceId=${data.invoice_id}&InvoiceKey=${data.invoice_key}&PaymentMethod=${data.payment_method}`,
    data.hashKey
  );

export const verifyFailedWebhook = (data: FawaterakFailedWebhookData): boolean =>
  verifySignature(
    `TransactionId=${data.transaction_id}&TransactionKey=${data.transaction_key}&PaymentMethod=${data.payment_method}`,
    data.hashKey
  );