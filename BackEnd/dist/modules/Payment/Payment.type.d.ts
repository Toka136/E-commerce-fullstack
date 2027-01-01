import { Prisma } from "../../generated/prisma/client";
import { paymentStatus } from "../../generated/prisma/enums";
import { OrderWithRelations, PaymentProviderResult } from "../Orders/order.types";
export interface paymentI {
    orderId: string;
    amount: Prisma.Decimal;
    provider?: string;
    paymentMethod: number;
    intentKey?: string;
    paymentUrl?: string;
    referenceNumber?: string;
    systemReference?: string;
    isoQr?: string;
    expireDate?: Date;
    status?: paymentStatus;
}
export interface PaymentProvider {
    name: "FAWATERAK";
    createCharge: (order: OrderWithRelations, method: number) => Promise<PaymentProviderResult>;
}
//# sourceMappingURL=Payment.type.d.ts.map