export declare const userRole: {
    readonly ADMIN: "ADMIN";
    readonly USER: "USER";
};
export type userRole = (typeof userRole)[keyof typeof userRole];
export declare const couponType: {
    readonly FIXED: "FIXED";
    readonly PERCENTAGE: "PERCENTAGE";
};
export type couponType = (typeof couponType)[keyof typeof couponType];
export declare const paymentMethod: {
    readonly COD: "COD";
    readonly ONLINE: "ONLINE";
};
export type paymentMethod = (typeof paymentMethod)[keyof typeof paymentMethod];
export declare const paymentStatus: {
    readonly PENDING: "PENDING";
    readonly COMPLETED: "COMPLETED";
    readonly FAILED: "FAILED";
};
export type paymentStatus = (typeof paymentStatus)[keyof typeof paymentStatus];
export declare const paymentFawaterakStatus: {
    readonly PENDING: "PENDING";
    readonly COMPLETED: "COMPLETED";
    readonly FAILED: "FAILED";
    readonly EXPIRED: "EXPIRED";
    readonly REFUND_PENDING: "REFUND_PENDING";
    readonly REFUND_REQUESTED: "REFUND_REQUESTED";
    readonly REFUNDED: "REFUNDED";
    readonly REFUND_FAILED: "REFUND_FAILED";
};
export type paymentFawaterakStatus = (typeof paymentFawaterakStatus)[keyof typeof paymentFawaterakStatus];
export declare const orderStatus: {
    readonly PENDING: "PENDING";
    readonly PROCESSING: "PROCESSING";
    readonly SHIPPED: "SHIPPED";
    readonly DELIVERED: "DELIVERED";
    readonly CANCELLED: "CANCELLED";
};
export type orderStatus = (typeof orderStatus)[keyof typeof orderStatus];
//# sourceMappingURL=enums.d.ts.map