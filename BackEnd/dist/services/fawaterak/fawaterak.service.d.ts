import { FawaterakTransactionPayload, FawaterakTransactionResponse } from "../../Types/fawaterakTypes";
export declare const getFawaterakAccessToken: () => Promise<any>;
export declare const getPaymentmethods: () => Promise<any>;
export declare const createFawaterakTransaction: (payload: FawaterakTransactionPayload) => Promise<FawaterakTransactionResponse>;
export declare const paidWebHookS: (orderId: string, transactionKey: string, orderAmount: number) => Promise<{
    user: {
        email: string;
        id: string;
        role: import("../../generated/prisma/enums").userRole;
        userName: string;
        phoneNumber: string | null;
        password: string;
        image: string | null;
        imagePublicId: string | null;
        verified: boolean;
        lastActiveAt: Date;
    };
    orderShippingAddress: {
        id: string;
        addressLine1: string;
        addressLine2: string | null;
        city: string;
        state: string;
        country: string;
        postalCode: string;
        mobile: string;
        orderId: string;
    } | null;
    orderItems: {
        id: string;
        bookId: string | null;
        quantity: number;
        priceAtPurchase: import("@prisma/client-runtime-utils").Decimal;
        titleAtPurchase: string;
        imageAtPurchase: string;
        orderId: string;
    }[];
} & {
    id: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
    subtotal: import("@prisma/client-runtime-utils").Decimal;
    discountAmount: import("@prisma/client-runtime-utils").Decimal;
    couponId: string | null;
    couponCode: string | null;
    shippingCost: import("@prisma/client-runtime-utils").Decimal;
    totalPrice: import("@prisma/client-runtime-utils").Decimal;
    paymentMethod: import("../../generated/prisma/enums").paymentMethod;
    paymentStatus: import("../../generated/prisma/enums").paymentStatus;
    orderStatus: import("../../generated/prisma/enums").orderStatus;
    paymentProviderMethodId: number | null;
    idempotencyKey: string | null;
}>;
export declare const failedWebHookS: (orderId: string, transactionKey: string, orderAmount: number) => Promise<{
    user: {
        email: string;
        id: string;
        role: import("../../generated/prisma/enums").userRole;
        userName: string;
        phoneNumber: string | null;
        password: string;
        image: string | null;
        imagePublicId: string | null;
        verified: boolean;
        lastActiveAt: Date;
    };
    orderShippingAddress: {
        id: string;
        addressLine1: string;
        addressLine2: string | null;
        city: string;
        state: string;
        country: string;
        postalCode: string;
        mobile: string;
        orderId: string;
    } | null;
    orderItems: {
        id: string;
        bookId: string | null;
        quantity: number;
        priceAtPurchase: import("@prisma/client-runtime-utils").Decimal;
        titleAtPurchase: string;
        imageAtPurchase: string;
        orderId: string;
    }[];
} & {
    id: string;
    userId: string;
    createdAt: Date;
    updatedAt: Date;
    subtotal: import("@prisma/client-runtime-utils").Decimal;
    discountAmount: import("@prisma/client-runtime-utils").Decimal;
    couponId: string | null;
    couponCode: string | null;
    shippingCost: import("@prisma/client-runtime-utils").Decimal;
    totalPrice: import("@prisma/client-runtime-utils").Decimal;
    paymentMethod: import("../../generated/prisma/enums").paymentMethod;
    paymentStatus: import("../../generated/prisma/enums").paymentStatus;
    orderStatus: import("../../generated/prisma/enums").orderStatus;
    paymentProviderMethodId: number | null;
    idempotencyKey: string | null;
}>;
//# sourceMappingURL=fawaterak.service.d.ts.map