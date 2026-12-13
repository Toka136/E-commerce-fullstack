import { orderStatus, paymentStatus, Prisma } from "../../generated/prisma/client";
import { OrderI } from "./order.types";
export declare const createOrder: (order: OrderI, tx?: Prisma.TransactionClient) => Promise<{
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
    paymentStatus: paymentStatus;
    orderStatus: orderStatus;
    paymentProviderMethodId: number | null;
    idempotencyKey: string | null;
}>;
export declare const findOrderByIdempotencyKey: (idempotencyKey: string, userId: string, tx?: Prisma.TransactionClient) => Promise<({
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
    paymentStatus: paymentStatus;
    orderStatus: orderStatus;
    paymentProviderMethodId: number | null;
    idempotencyKey: string | null;
}) | null>;
export declare const getOrdersByUserId: (userId: string, status?: orderStatus, skip?: number, pageSize?: number) => Promise<{
    orders: ({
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
        paymentStatus: paymentStatus;
        orderStatus: orderStatus;
        paymentProviderMethodId: number | null;
        idempotencyKey: string | null;
    })[];
    totalCount: number;
    totalPages: number;
}>;
export declare const getOrdersCountByUserId: (userId: string) => Promise<number>;
export declare const getOrders: (status?: orderStatus, skip?: number, pageSize?: number) => Promise<{
    orders: ({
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
        paymentStatus: paymentStatus;
        orderStatus: orderStatus;
        paymentProviderMethodId: number | null;
        idempotencyKey: string | null;
    })[];
    totalCount: number;
    totalPages: number;
}>;
export declare const findOrderById: (id: string, tx?: Prisma.TransactionClient) => Promise<({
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
    paymentStatus: paymentStatus;
    orderStatus: orderStatus;
    paymentProviderMethodId: number | null;
    idempotencyKey: string | null;
}) | null>;
export declare const updateOrderStatus: (id: string, orderStatus: orderStatus, tx?: Prisma.TransactionClient) => Promise<{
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
    paymentStatus: paymentStatus;
    orderStatus: orderStatus;
    paymentProviderMethodId: number | null;
    idempotencyKey: string | null;
}>;
export declare const cancelOrder: (id: string, tx?: Prisma.TransactionClient) => Promise<Prisma.BatchPayload>;
export declare const updateOrderPaymentStatus: (id: string, paymentStatus: paymentStatus, tx?: Prisma.TransactionClient) => Promise<{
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
    paymentStatus: paymentStatus;
    orderStatus: orderStatus;
    paymentProviderMethodId: number | null;
    idempotencyKey: string | null;
}>;
export declare const getRevenue: () => Promise<0 | import("@prisma/client-runtime-utils").Decimal>;
export declare const getCurrentMRevenue: (startOfCurrentMonth: Date) => Promise<0 | import("@prisma/client-runtime-utils").Decimal>;
export declare const getPrevMRevenue: (startOfPreviousMonth: Date, endOfPreviousMonth: Date) => Promise<0 | import("@prisma/client-runtime-utils").Decimal>;
export declare const getPendingRevenue: () => Promise<0 | import("@prisma/client-runtime-utils").Decimal>;
//# sourceMappingURL=order.repo.d.ts.map