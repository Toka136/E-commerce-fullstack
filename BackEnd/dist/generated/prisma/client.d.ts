import * as runtime from "@prisma/client/runtime/client";
import * as $Class from "./internal/class";
import * as Prisma from "./internal/prismaNamespace";
export * as $Enums from './enums';
export * from "./enums";
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export declare const PrismaClient: $Class.PrismaClientConstructor;
export type PrismaClient<LogOpts extends Prisma.LogLevel = never, OmitOpts extends Prisma.PrismaClientOptions["omit"] = Prisma.PrismaClientOptions["omit"], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = $Class.PrismaClient<LogOpts, OmitOpts, ExtArgs>;
export { Prisma };
/**
 * Model User
 *
 */
export type User = Prisma.UserModel;
/**
 * Model Address
 *
 */
export type Address = Prisma.AddressModel;
/**
 * Model emailVerification
 *
 */
export type emailVerification = Prisma.emailVerificationModel;
/**
 * Model resetPassword
 *
 */
export type resetPassword = Prisma.resetPasswordModel;
/**
 * Model Category
 *
 */
export type Category = Prisma.CategoryModel;
/**
 * Model BookRate
 *
 */
export type BookRate = Prisma.BookRateModel;
/**
 * Model BookReview
 *
 */
export type BookReview = Prisma.BookReviewModel;
/**
 * Model Book
 *
 */
export type Book = Prisma.BookModel;
/**
 * Model wishList
 *
 */
export type wishList = Prisma.wishListModel;
/**
 * Model Cart
 *
 */
export type Cart = Prisma.CartModel;
/**
 * Model CartItem
 *
 */
export type CartItem = Prisma.CartItemModel;
/**
 * Model Coupon
 *
 */
export type Coupon = Prisma.CouponModel;
/**
 * Model CouponUsage
 *
 */
export type CouponUsage = Prisma.CouponUsageModel;
/**
 * Model Order
 *
 */
export type Order = Prisma.OrderModel;
/**
 * Model OrderItem
 *
 */
export type OrderItem = Prisma.OrderItemModel;
/**
 * Model Payment
 *
 */
export type Payment = Prisma.PaymentModel;
/**
 * Model OrderShippingAddress
 *
 */
export type OrderShippingAddress = Prisma.OrderShippingAddressModel;
//# sourceMappingURL=client.d.ts.map