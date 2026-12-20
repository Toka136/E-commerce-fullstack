import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models';
export type * from './prismaNamespace';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: import("@prisma/client-runtime-utils").DbNullClass;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: import("@prisma/client-runtime-utils").JsonNullClass;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: import("@prisma/client-runtime-utils").AnyNullClass;
export declare const ModelName: {
    readonly User: "User";
    readonly Address: "Address";
    readonly emailVerification: "emailVerification";
    readonly resetPassword: "resetPassword";
    readonly Category: "Category";
    readonly BookRate: "BookRate";
    readonly BookReview: "BookReview";
    readonly Book: "Book";
    readonly wishList: "wishList";
    readonly Cart: "Cart";
    readonly CartItem: "CartItem";
    readonly Coupon: "Coupon";
    readonly CouponUsage: "CouponUsage";
    readonly Order: "Order";
    readonly OrderItem: "OrderItem";
    readonly Payment: "Payment";
    readonly OrderShippingAddress: "OrderShippingAddress";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UserScalarFieldEnum: {
    readonly id: "id";
    readonly userName: "userName";
    readonly email: "email";
    readonly phoneNumber: "phoneNumber";
    readonly password: "password";
    readonly role: "role";
    readonly image: "image";
    readonly imagePublicId: "imagePublicId";
    readonly verified: "verified";
    readonly lastActiveAt: "lastActiveAt";
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const AddressScalarFieldEnum: {
    readonly id: "id";
    readonly title: "title";
    readonly addressLine1: "addressLine1";
    readonly addressLine2: "addressLine2";
    readonly city: "city";
    readonly state: "state";
    readonly country: "country";
    readonly postalCode: "postalCode";
    readonly mobile: "mobile";
    readonly isDefault: "isDefault";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly userId: "userId";
};
export type AddressScalarFieldEnum = (typeof AddressScalarFieldEnum)[keyof typeof AddressScalarFieldEnum];
export declare const EmailVerificationScalarFieldEnum: {
    readonly userId: "userId";
    readonly tokenHash: "tokenHash";
    readonly expiresAt: "expiresAt";
};
export type EmailVerificationScalarFieldEnum = (typeof EmailVerificationScalarFieldEnum)[keyof typeof EmailVerificationScalarFieldEnum];
export declare const ResetPasswordScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly tokenHash: "tokenHash";
    readonly expiresAt: "expiresAt";
};
export type ResetPasswordScalarFieldEnum = (typeof ResetPasswordScalarFieldEnum)[keyof typeof ResetPasswordScalarFieldEnum];
export declare const CategoryScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly description: "description";
    readonly slug: "slug";
};
export type CategoryScalarFieldEnum = (typeof CategoryScalarFieldEnum)[keyof typeof CategoryScalarFieldEnum];
export declare const BookRateScalarFieldEnum: {
    readonly id: "id";
    readonly average: "average";
    readonly count: "count";
    readonly bookId: "bookId";
};
export type BookRateScalarFieldEnum = (typeof BookRateScalarFieldEnum)[keyof typeof BookRateScalarFieldEnum];
export declare const BookReviewScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly bookId: "bookId";
    readonly rating: "rating";
    readonly review: "review";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type BookReviewScalarFieldEnum = (typeof BookReviewScalarFieldEnum)[keyof typeof BookReviewScalarFieldEnum];
export declare const BookScalarFieldEnum: {
    readonly id: "id";
    readonly title: "title";
    readonly description: "description";
    readonly coverImage: "coverImage";
    readonly imagePublicId: "imagePublicId";
    readonly author: "author";
    readonly categoryId: "categoryId";
    readonly price: "price";
    readonly stock: "stock";
    readonly pages: "pages";
    readonly createdAt: "createdAt";
};
export type BookScalarFieldEnum = (typeof BookScalarFieldEnum)[keyof typeof BookScalarFieldEnum];
export declare const WishListScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
};
export type WishListScalarFieldEnum = (typeof WishListScalarFieldEnum)[keyof typeof WishListScalarFieldEnum];
export declare const CartScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly subtotal: "subtotal";
    readonly totalAfterCoupon: "totalAfterCoupon";
    readonly discountAmount: "discountAmount";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly couponId: "couponId";
};
export type CartScalarFieldEnum = (typeof CartScalarFieldEnum)[keyof typeof CartScalarFieldEnum];
export declare const CartItemScalarFieldEnum: {
    readonly id: "id";
    readonly cartId: "cartId";
    readonly bookId: "bookId";
    readonly quantity: "quantity";
    readonly priceAtPurchase: "priceAtPurchase";
};
export type CartItemScalarFieldEnum = (typeof CartItemScalarFieldEnum)[keyof typeof CartItemScalarFieldEnum];
export declare const CouponScalarFieldEnum: {
    readonly id: "id";
    readonly code: "code";
    readonly type: "type";
    readonly discount: "discount";
    readonly minAmount: "minAmount";
    readonly maxAmount: "maxAmount";
    readonly startDate: "startDate";
    readonly endDate: "endDate";
    readonly useCount: "useCount";
    readonly maxUsesPerUser: "maxUsesPerUser";
    readonly maxUses: "maxUses";
    readonly isActive: "isActive";
};
export type CouponScalarFieldEnum = (typeof CouponScalarFieldEnum)[keyof typeof CouponScalarFieldEnum];
export declare const CouponUsageScalarFieldEnum: {
    readonly id: "id";
    readonly couponId: "couponId";
    readonly userId: "userId";
    readonly usageCount: "usageCount";
};
export type CouponUsageScalarFieldEnum = (typeof CouponUsageScalarFieldEnum)[keyof typeof CouponUsageScalarFieldEnum];
export declare const OrderScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly subtotal: "subtotal";
    readonly discountAmount: "discountAmount";
    readonly shippingCost: "shippingCost";
    readonly totalPrice: "totalPrice";
    readonly couponCode: "couponCode";
    readonly couponId: "couponId";
    readonly paymentMethod: "paymentMethod";
    readonly paymentStatus: "paymentStatus";
    readonly orderStatus: "orderStatus";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
    readonly paymentProviderMethodId: "paymentProviderMethodId";
    readonly idempotencyKey: "idempotencyKey";
};
export type OrderScalarFieldEnum = (typeof OrderScalarFieldEnum)[keyof typeof OrderScalarFieldEnum];
export declare const OrderItemScalarFieldEnum: {
    readonly id: "id";
    readonly orderId: "orderId";
    readonly bookId: "bookId";
    readonly quantity: "quantity";
    readonly priceAtPurchase: "priceAtPurchase";
    readonly titleAtPurchase: "titleAtPurchase";
    readonly imageAtPurchase: "imageAtPurchase";
};
export type OrderItemScalarFieldEnum = (typeof OrderItemScalarFieldEnum)[keyof typeof OrderItemScalarFieldEnum];
export declare const PaymentScalarFieldEnum: {
    readonly id: "id";
    readonly orderId: "orderId";
    readonly transaction_id: "transaction_id";
    readonly expireDate: "expireDate";
    readonly provider: "provider";
    readonly paymentMethod: "paymentMethod";
    readonly intentKey: "intentKey";
    readonly paymentUrl: "paymentUrl";
    readonly referenceNumber: "referenceNumber";
    readonly systemReference: "systemReference";
    readonly isoQr: "isoQr";
    readonly amount: "amount";
    readonly status: "status";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PaymentScalarFieldEnum = (typeof PaymentScalarFieldEnum)[keyof typeof PaymentScalarFieldEnum];
export declare const OrderShippingAddressScalarFieldEnum: {
    readonly id: "id";
    readonly addressLine1: "addressLine1";
    readonly addressLine2: "addressLine2";
    readonly city: "city";
    readonly state: "state";
    readonly country: "country";
    readonly postalCode: "postalCode";
    readonly mobile: "mobile";
    readonly orderId: "orderId";
};
export type OrderShippingAddressScalarFieldEnum = (typeof OrderShippingAddressScalarFieldEnum)[keyof typeof OrderShippingAddressScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
//# sourceMappingURL=prismaNamespaceBrowser.d.ts.map