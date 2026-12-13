import { orderStatus, paymentMethod, Prisma } from "../../generated/prisma/client";
import { orderQueryI, ShippingAddressI } from "./order.types";
export declare const createOrderWithoutPayS: (id: string, idempotencyKey: string, address: ShippingAddressI, paymentMethod: paymentMethod, tx?: Prisma.TransactionClient) => Promise<{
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
    paymentMethod: paymentMethod;
    paymentStatus: import("../../generated/prisma/enums").paymentStatus;
    orderStatus: orderStatus;
    paymentProviderMethodId: number | null;
    idempotencyKey: string | null;
}>;
export declare const getOrdersS: (id: string, role: string, query: orderQueryI) => Promise<{
    currentPage: number;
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
        paymentMethod: paymentMethod;
        paymentStatus: import("../../generated/prisma/enums").paymentStatus;
        orderStatus: orderStatus;
        paymentProviderMethodId: number | null;
        idempotencyKey: string | null;
    })[];
    totalCount: number;
    totalPages: number;
}>;
export declare const changeOrderStatusS: (id: string, orderStatus: orderStatus) => Promise<({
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
    paymentMethod: paymentMethod;
    paymentStatus: import("../../generated/prisma/enums").paymentStatus;
    orderStatus: orderStatus;
    paymentProviderMethodId: number | null;
    idempotencyKey: string | null;
}) | null>;
export declare const getOrderS: (id: string, userId: string, role: string) => Promise<({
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
    paymentMethod: paymentMethod;
    paymentStatus: import("../../generated/prisma/enums").paymentStatus;
    orderStatus: orderStatus;
    paymentProviderMethodId: number | null;
    idempotencyKey: string | null;
}) | {
    order: {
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
        paymentMethod: paymentMethod;
        paymentStatus: import("../../generated/prisma/enums").paymentStatus;
        orderStatus: orderStatus;
        paymentProviderMethodId: number | null;
        idempotencyKey: string | null;
    };
    payment: {
        id: string;
        expireDate: Date | null;
    } | null;
}>;
export declare const cancelOrderS: (id: string, tx?: Prisma.TransactionClient) => Promise<({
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
    paymentMethod: paymentMethod;
    paymentStatus: import("../../generated/prisma/enums").paymentStatus;
    orderStatus: orderStatus;
    paymentProviderMethodId: number | null;
    idempotencyKey: string | null;
}) | null>;
export declare const createOrderS: (id: string, address: ShippingAddressI, paymentMethod: paymentMethod, idempotencyKey: string) => Promise<{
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
    paymentMethod: paymentMethod;
    paymentStatus: import("../../generated/prisma/enums").paymentStatus;
    orderStatus: orderStatus;
    paymentProviderMethodId: number | null;
    idempotencyKey: string | null;
}>;
export declare const payOrderS: (orderId: string, paymentMethodNumber: number, userId: string) => Promise<{
    id: string;
    createdAt: Date;
    updatedAt: Date;
    paymentMethod: number;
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
//# sourceMappingURL=order.service.d.ts.map