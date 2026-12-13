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
export declare const verifyPaidWebhook: (data: FawaterakWebhookData) => boolean;
export declare const verifyFailedWebhook: (data: FawaterakFailedWebhookData) => boolean;
export {};
//# sourceMappingURL=fawaterakHashes.d.ts.map