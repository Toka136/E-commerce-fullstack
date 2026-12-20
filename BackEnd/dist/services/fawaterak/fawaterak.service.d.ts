import { FawaterakTransactionPayload, FawaterakTransactionResponse } from "../../Types/fawaterakTypes";
import { OrderWithRelations, PaymentProviderResult } from "../../modules/Orders/order.types";
export declare const getFawaterakAccessToken: () => Promise<any>;
export declare const getPaymentmethods: () => Promise<any>;
export declare const createFawaterakTransaction: (payload: FawaterakTransactionPayload) => Promise<FawaterakTransactionResponse>;
export declare function payWFawaterak(order: OrderWithRelations, paymentMethodNumber: number): Promise<PaymentProviderResult>;
//# sourceMappingURL=fawaterak.service.d.ts.map