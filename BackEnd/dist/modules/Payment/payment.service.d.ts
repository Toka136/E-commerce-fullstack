import { PaymentProvider } from "./Payment.type";
export declare const getPaymentDetailsS: (userId: string, paymentId: string) => Promise<{
    order: {
        id: string;
        userId: string;
    };
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    paymentMethod: number;
    transaction_id: number | null;
    expireDate: Date | null;
    provider: string;
    intentKey: string | null;
    paymentUrl: string | null;
    referenceNumber: string | null;
    systemReference: string | null;
    isoQr: string | null;
    amount: import("@prisma/client-runtime-utils").Decimal;
    status: import("../../generated/prisma/enums").paymentFawaterakStatus;
    orderId: string;
}>;
export declare const payOrderS: (provider: PaymentProvider) => (orderId: string, paymentMethodNumber: number, userId: string) => Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    paymentMethod: number;
    transaction_id: number | null;
    expireDate: Date | null;
    provider: string;
    intentKey: string | null;
    paymentUrl: string | null;
    referenceNumber: string | null;
    systemReference: string | null;
    isoQr: string | null;
    amount: import("@prisma/client-runtime-utils").Decimal;
    status: import("../../generated/prisma/enums").paymentFawaterakStatus;
    orderId: string;
}>;
//# sourceMappingURL=payment.service.d.ts.map