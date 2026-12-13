import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model User
 *
 */
export type UserModel = runtime.Types.Result.DefaultSelection<Prisma.$UserPayload>;
export type AggregateUser = {
    _count: UserCountAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type UserMinAggregateOutputType = {
    id: string | null;
    userName: string | null;
    email: string | null;
    phoneNumber: string | null;
    password: string | null;
    role: $Enums.userRole | null;
    image: string | null;
    imagePublicId: string | null;
    verified: boolean | null;
    lastActiveAt: Date | null;
};
export type UserMaxAggregateOutputType = {
    id: string | null;
    userName: string | null;
    email: string | null;
    phoneNumber: string | null;
    password: string | null;
    role: $Enums.userRole | null;
    image: string | null;
    imagePublicId: string | null;
    verified: boolean | null;
    lastActiveAt: Date | null;
};
export type UserCountAggregateOutputType = {
    id: number;
    userName: number;
    email: number;
    phoneNumber: number;
    password: number;
    role: number;
    image: number;
    imagePublicId: number;
    verified: number;
    lastActiveAt: number;
    _all: number;
};
export type UserMinAggregateInputType = {
    id?: true;
    userName?: true;
    email?: true;
    phoneNumber?: true;
    password?: true;
    role?: true;
    image?: true;
    imagePublicId?: true;
    verified?: true;
    lastActiveAt?: true;
};
export type UserMaxAggregateInputType = {
    id?: true;
    userName?: true;
    email?: true;
    phoneNumber?: true;
    password?: true;
    role?: true;
    image?: true;
    imagePublicId?: true;
    verified?: true;
    lastActiveAt?: true;
};
export type UserCountAggregateInputType = {
    id?: true;
    userName?: true;
    email?: true;
    phoneNumber?: true;
    password?: true;
    role?: true;
    image?: true;
    imagePublicId?: true;
    verified?: true;
    lastActiveAt?: true;
    _all?: true;
};
export type UserAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType;
};
export type GetUserAggregateType<T extends UserAggregateArgs> = {
    [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUser[P]> : Prisma.GetScalarType<T[P], AggregateUser[P]>;
};
export type UserGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithAggregationInput | Prisma.UserOrderByWithAggregationInput[];
    by: Prisma.UserScalarFieldEnum[] | Prisma.UserScalarFieldEnum;
    having?: Prisma.UserScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UserCountAggregateInputType | true;
    _min?: UserMinAggregateInputType;
    _max?: UserMaxAggregateInputType;
};
export type UserGroupByOutputType = {
    id: string;
    userName: string;
    email: string;
    phoneNumber: string | null;
    password: string;
    role: $Enums.userRole;
    image: string | null;
    imagePublicId: string | null;
    verified: boolean;
    lastActiveAt: Date;
    _count: UserCountAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UserGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]>;
}>>;
export type UserWhereInput = {
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    id?: Prisma.StringFilter<"User"> | string;
    userName?: Prisma.StringFilter<"User"> | string;
    email?: Prisma.StringFilter<"User"> | string;
    phoneNumber?: Prisma.StringNullableFilter<"User"> | string | null;
    password?: Prisma.StringFilter<"User"> | string;
    role?: Prisma.EnumuserRoleFilter<"User"> | $Enums.userRole;
    image?: Prisma.StringNullableFilter<"User"> | string | null;
    imagePublicId?: Prisma.StringNullableFilter<"User"> | string | null;
    verified?: Prisma.BoolFilter<"User"> | boolean;
    lastActiveAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    emailVerification?: Prisma.XOR<Prisma.EmailVerificationNullableScalarRelationFilter, Prisma.emailVerificationWhereInput> | null;
    resetPassword?: Prisma.XOR<Prisma.ResetPasswordNullableScalarRelationFilter, Prisma.resetPasswordWhereInput> | null;
    reviews?: Prisma.BookReviewListRelationFilter;
    wishList?: Prisma.XOR<Prisma.WishListNullableScalarRelationFilter, Prisma.wishListWhereInput> | null;
    cart?: Prisma.XOR<Prisma.CartNullableScalarRelationFilter, Prisma.CartWhereInput> | null;
    couponUsage?: Prisma.CouponUsageListRelationFilter;
    addresses?: Prisma.AddressListRelationFilter;
    orders?: Prisma.OrderListRelationFilter;
};
export type UserOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userName?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phoneNumber?: Prisma.SortOrderInput | Prisma.SortOrder;
    password?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    image?: Prisma.SortOrderInput | Prisma.SortOrder;
    imagePublicId?: Prisma.SortOrderInput | Prisma.SortOrder;
    verified?: Prisma.SortOrder;
    lastActiveAt?: Prisma.SortOrder;
    emailVerification?: Prisma.emailVerificationOrderByWithRelationInput;
    resetPassword?: Prisma.resetPasswordOrderByWithRelationInput;
    reviews?: Prisma.BookReviewOrderByRelationAggregateInput;
    wishList?: Prisma.wishListOrderByWithRelationInput;
    cart?: Prisma.CartOrderByWithRelationInput;
    couponUsage?: Prisma.CouponUsageOrderByRelationAggregateInput;
    addresses?: Prisma.AddressOrderByRelationAggregateInput;
    orders?: Prisma.OrderOrderByRelationAggregateInput;
};
export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    email?: string;
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    userName?: Prisma.StringFilter<"User"> | string;
    phoneNumber?: Prisma.StringNullableFilter<"User"> | string | null;
    password?: Prisma.StringFilter<"User"> | string;
    role?: Prisma.EnumuserRoleFilter<"User"> | $Enums.userRole;
    image?: Prisma.StringNullableFilter<"User"> | string | null;
    imagePublicId?: Prisma.StringNullableFilter<"User"> | string | null;
    verified?: Prisma.BoolFilter<"User"> | boolean;
    lastActiveAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    emailVerification?: Prisma.XOR<Prisma.EmailVerificationNullableScalarRelationFilter, Prisma.emailVerificationWhereInput> | null;
    resetPassword?: Prisma.XOR<Prisma.ResetPasswordNullableScalarRelationFilter, Prisma.resetPasswordWhereInput> | null;
    reviews?: Prisma.BookReviewListRelationFilter;
    wishList?: Prisma.XOR<Prisma.WishListNullableScalarRelationFilter, Prisma.wishListWhereInput> | null;
    cart?: Prisma.XOR<Prisma.CartNullableScalarRelationFilter, Prisma.CartWhereInput> | null;
    couponUsage?: Prisma.CouponUsageListRelationFilter;
    addresses?: Prisma.AddressListRelationFilter;
    orders?: Prisma.OrderListRelationFilter;
}, "id" | "email">;
export type UserOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userName?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phoneNumber?: Prisma.SortOrderInput | Prisma.SortOrder;
    password?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    image?: Prisma.SortOrderInput | Prisma.SortOrder;
    imagePublicId?: Prisma.SortOrderInput | Prisma.SortOrder;
    verified?: Prisma.SortOrder;
    lastActiveAt?: Prisma.SortOrder;
    _count?: Prisma.UserCountOrderByAggregateInput;
    _max?: Prisma.UserMaxOrderByAggregateInput;
    _min?: Prisma.UserMinOrderByAggregateInput;
};
export type UserScalarWhereWithAggregatesInput = {
    AND?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    OR?: Prisma.UserScalarWhereWithAggregatesInput[];
    NOT?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"User"> | string;
    userName?: Prisma.StringWithAggregatesFilter<"User"> | string;
    email?: Prisma.StringWithAggregatesFilter<"User"> | string;
    phoneNumber?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    password?: Prisma.StringWithAggregatesFilter<"User"> | string;
    role?: Prisma.EnumuserRoleWithAggregatesFilter<"User"> | $Enums.userRole;
    image?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    imagePublicId?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    verified?: Prisma.BoolWithAggregatesFilter<"User"> | boolean;
    lastActiveAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
};
export type UserCreateInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationCreateNestedOneWithoutUserInput;
    resetPassword?: Prisma.resetPasswordCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewCreateNestedManyWithoutUserInput;
    wishList?: Prisma.wishListCreateNestedOneWithoutUserInput;
    cart?: Prisma.CartCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageCreateNestedManyWithoutUserInput;
    addresses?: Prisma.AddressCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedCreateNestedOneWithoutUserInput;
    resetPassword?: Prisma.resetPasswordUncheckedCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewUncheckedCreateNestedManyWithoutUserInput;
    wishList?: Prisma.wishListUncheckedCreateNestedOneWithoutUserInput;
    cart?: Prisma.CartUncheckedCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageUncheckedCreateNestedManyWithoutUserInput;
    addresses?: Prisma.AddressUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
};
export type UserUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUpdateOneWithoutUserNestedInput;
    resetPassword?: Prisma.resetPasswordUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUpdateManyWithoutUserNestedInput;
    wishList?: Prisma.wishListUpdateOneWithoutUserNestedInput;
    cart?: Prisma.CartUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUpdateManyWithoutUserNestedInput;
    addresses?: Prisma.AddressUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedUpdateOneWithoutUserNestedInput;
    resetPassword?: Prisma.resetPasswordUncheckedUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUncheckedUpdateManyWithoutUserNestedInput;
    wishList?: Prisma.wishListUncheckedUpdateOneWithoutUserNestedInput;
    cart?: Prisma.CartUncheckedUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUncheckedUpdateManyWithoutUserNestedInput;
    addresses?: Prisma.AddressUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateManyInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
};
export type UserUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userName?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phoneNumber?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    image?: Prisma.SortOrder;
    imagePublicId?: Prisma.SortOrder;
    verified?: Prisma.SortOrder;
    lastActiveAt?: Prisma.SortOrder;
};
export type UserMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userName?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phoneNumber?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    image?: Prisma.SortOrder;
    imagePublicId?: Prisma.SortOrder;
    verified?: Prisma.SortOrder;
    lastActiveAt?: Prisma.SortOrder;
};
export type UserMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userName?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    phoneNumber?: Prisma.SortOrder;
    password?: Prisma.SortOrder;
    role?: Prisma.SortOrder;
    image?: Prisma.SortOrder;
    imagePublicId?: Prisma.SortOrder;
    verified?: Prisma.SortOrder;
    lastActiveAt?: Prisma.SortOrder;
};
export type UserScalarRelationFilter = {
    is?: Prisma.UserWhereInput;
    isNot?: Prisma.UserWhereInput;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type EnumuserRoleFieldUpdateOperationsInput = {
    set?: $Enums.userRole;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type UserCreateNestedOneWithoutAddressesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAddressesInput, Prisma.UserUncheckedCreateWithoutAddressesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAddressesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutAddressesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAddressesInput, Prisma.UserUncheckedCreateWithoutAddressesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAddressesInput;
    upsert?: Prisma.UserUpsertWithoutAddressesInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutAddressesInput, Prisma.UserUpdateWithoutAddressesInput>, Prisma.UserUncheckedUpdateWithoutAddressesInput>;
};
export type UserCreateNestedOneWithoutEmailVerificationInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutEmailVerificationInput, Prisma.UserUncheckedCreateWithoutEmailVerificationInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutEmailVerificationInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutEmailVerificationNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutEmailVerificationInput, Prisma.UserUncheckedCreateWithoutEmailVerificationInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutEmailVerificationInput;
    upsert?: Prisma.UserUpsertWithoutEmailVerificationInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutEmailVerificationInput, Prisma.UserUpdateWithoutEmailVerificationInput>, Prisma.UserUncheckedUpdateWithoutEmailVerificationInput>;
};
export type UserCreateNestedOneWithoutResetPasswordInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutResetPasswordInput, Prisma.UserUncheckedCreateWithoutResetPasswordInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutResetPasswordInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutResetPasswordNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutResetPasswordInput, Prisma.UserUncheckedCreateWithoutResetPasswordInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutResetPasswordInput;
    upsert?: Prisma.UserUpsertWithoutResetPasswordInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutResetPasswordInput, Prisma.UserUpdateWithoutResetPasswordInput>, Prisma.UserUncheckedUpdateWithoutResetPasswordInput>;
};
export type UserCreateNestedOneWithoutReviewsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReviewsInput, Prisma.UserUncheckedCreateWithoutReviewsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReviewsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutReviewsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReviewsInput, Prisma.UserUncheckedCreateWithoutReviewsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReviewsInput;
    upsert?: Prisma.UserUpsertWithoutReviewsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutReviewsInput, Prisma.UserUpdateWithoutReviewsInput>, Prisma.UserUncheckedUpdateWithoutReviewsInput>;
};
export type UserCreateNestedOneWithoutWishListInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutWishListInput, Prisma.UserUncheckedCreateWithoutWishListInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutWishListInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutWishListNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutWishListInput, Prisma.UserUncheckedCreateWithoutWishListInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutWishListInput;
    upsert?: Prisma.UserUpsertWithoutWishListInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutWishListInput, Prisma.UserUpdateWithoutWishListInput>, Prisma.UserUncheckedUpdateWithoutWishListInput>;
};
export type UserCreateNestedOneWithoutCartInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCartInput, Prisma.UserUncheckedCreateWithoutCartInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCartInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutCartNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCartInput, Prisma.UserUncheckedCreateWithoutCartInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCartInput;
    upsert?: Prisma.UserUpsertWithoutCartInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutCartInput, Prisma.UserUpdateWithoutCartInput>, Prisma.UserUncheckedUpdateWithoutCartInput>;
};
export type UserCreateNestedOneWithoutCouponUsageInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCouponUsageInput, Prisma.UserUncheckedCreateWithoutCouponUsageInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCouponUsageInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutCouponUsageNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCouponUsageInput, Prisma.UserUncheckedCreateWithoutCouponUsageInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCouponUsageInput;
    upsert?: Prisma.UserUpsertWithoutCouponUsageInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutCouponUsageInput, Prisma.UserUpdateWithoutCouponUsageInput>, Prisma.UserUncheckedUpdateWithoutCouponUsageInput>;
};
export type UserCreateNestedOneWithoutOrdersInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutOrdersInput, Prisma.UserUncheckedCreateWithoutOrdersInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutOrdersInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutOrdersNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutOrdersInput, Prisma.UserUncheckedCreateWithoutOrdersInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutOrdersInput;
    upsert?: Prisma.UserUpsertWithoutOrdersInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutOrdersInput, Prisma.UserUpdateWithoutOrdersInput>, Prisma.UserUncheckedUpdateWithoutOrdersInput>;
};
export type UserCreateWithoutAddressesInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationCreateNestedOneWithoutUserInput;
    resetPassword?: Prisma.resetPasswordCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewCreateNestedManyWithoutUserInput;
    wishList?: Prisma.wishListCreateNestedOneWithoutUserInput;
    cart?: Prisma.CartCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutAddressesInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedCreateNestedOneWithoutUserInput;
    resetPassword?: Prisma.resetPasswordUncheckedCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewUncheckedCreateNestedManyWithoutUserInput;
    wishList?: Prisma.wishListUncheckedCreateNestedOneWithoutUserInput;
    cart?: Prisma.CartUncheckedCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutAddressesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutAddressesInput, Prisma.UserUncheckedCreateWithoutAddressesInput>;
};
export type UserUpsertWithoutAddressesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutAddressesInput, Prisma.UserUncheckedUpdateWithoutAddressesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutAddressesInput, Prisma.UserUncheckedCreateWithoutAddressesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutAddressesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutAddressesInput, Prisma.UserUncheckedUpdateWithoutAddressesInput>;
};
export type UserUpdateWithoutAddressesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUpdateOneWithoutUserNestedInput;
    resetPassword?: Prisma.resetPasswordUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUpdateManyWithoutUserNestedInput;
    wishList?: Prisma.wishListUpdateOneWithoutUserNestedInput;
    cart?: Prisma.CartUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutAddressesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedUpdateOneWithoutUserNestedInput;
    resetPassword?: Prisma.resetPasswordUncheckedUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUncheckedUpdateManyWithoutUserNestedInput;
    wishList?: Prisma.wishListUncheckedUpdateOneWithoutUserNestedInput;
    cart?: Prisma.CartUncheckedUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutEmailVerificationInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    resetPassword?: Prisma.resetPasswordCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewCreateNestedManyWithoutUserInput;
    wishList?: Prisma.wishListCreateNestedOneWithoutUserInput;
    cart?: Prisma.CartCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageCreateNestedManyWithoutUserInput;
    addresses?: Prisma.AddressCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutEmailVerificationInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    resetPassword?: Prisma.resetPasswordUncheckedCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewUncheckedCreateNestedManyWithoutUserInput;
    wishList?: Prisma.wishListUncheckedCreateNestedOneWithoutUserInput;
    cart?: Prisma.CartUncheckedCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageUncheckedCreateNestedManyWithoutUserInput;
    addresses?: Prisma.AddressUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutEmailVerificationInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutEmailVerificationInput, Prisma.UserUncheckedCreateWithoutEmailVerificationInput>;
};
export type UserUpsertWithoutEmailVerificationInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutEmailVerificationInput, Prisma.UserUncheckedUpdateWithoutEmailVerificationInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutEmailVerificationInput, Prisma.UserUncheckedCreateWithoutEmailVerificationInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutEmailVerificationInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutEmailVerificationInput, Prisma.UserUncheckedUpdateWithoutEmailVerificationInput>;
};
export type UserUpdateWithoutEmailVerificationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resetPassword?: Prisma.resetPasswordUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUpdateManyWithoutUserNestedInput;
    wishList?: Prisma.wishListUpdateOneWithoutUserNestedInput;
    cart?: Prisma.CartUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUpdateManyWithoutUserNestedInput;
    addresses?: Prisma.AddressUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutEmailVerificationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resetPassword?: Prisma.resetPasswordUncheckedUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUncheckedUpdateManyWithoutUserNestedInput;
    wishList?: Prisma.wishListUncheckedUpdateOneWithoutUserNestedInput;
    cart?: Prisma.CartUncheckedUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUncheckedUpdateManyWithoutUserNestedInput;
    addresses?: Prisma.AddressUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutResetPasswordInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewCreateNestedManyWithoutUserInput;
    wishList?: Prisma.wishListCreateNestedOneWithoutUserInput;
    cart?: Prisma.CartCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageCreateNestedManyWithoutUserInput;
    addresses?: Prisma.AddressCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutResetPasswordInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewUncheckedCreateNestedManyWithoutUserInput;
    wishList?: Prisma.wishListUncheckedCreateNestedOneWithoutUserInput;
    cart?: Prisma.CartUncheckedCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageUncheckedCreateNestedManyWithoutUserInput;
    addresses?: Prisma.AddressUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutResetPasswordInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutResetPasswordInput, Prisma.UserUncheckedCreateWithoutResetPasswordInput>;
};
export type UserUpsertWithoutResetPasswordInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutResetPasswordInput, Prisma.UserUncheckedUpdateWithoutResetPasswordInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutResetPasswordInput, Prisma.UserUncheckedCreateWithoutResetPasswordInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutResetPasswordInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutResetPasswordInput, Prisma.UserUncheckedUpdateWithoutResetPasswordInput>;
};
export type UserUpdateWithoutResetPasswordInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUpdateManyWithoutUserNestedInput;
    wishList?: Prisma.wishListUpdateOneWithoutUserNestedInput;
    cart?: Prisma.CartUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUpdateManyWithoutUserNestedInput;
    addresses?: Prisma.AddressUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutResetPasswordInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUncheckedUpdateManyWithoutUserNestedInput;
    wishList?: Prisma.wishListUncheckedUpdateOneWithoutUserNestedInput;
    cart?: Prisma.CartUncheckedUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUncheckedUpdateManyWithoutUserNestedInput;
    addresses?: Prisma.AddressUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutReviewsInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationCreateNestedOneWithoutUserInput;
    resetPassword?: Prisma.resetPasswordCreateNestedOneWithoutUserInput;
    wishList?: Prisma.wishListCreateNestedOneWithoutUserInput;
    cart?: Prisma.CartCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageCreateNestedManyWithoutUserInput;
    addresses?: Prisma.AddressCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutReviewsInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedCreateNestedOneWithoutUserInput;
    resetPassword?: Prisma.resetPasswordUncheckedCreateNestedOneWithoutUserInput;
    wishList?: Prisma.wishListUncheckedCreateNestedOneWithoutUserInput;
    cart?: Prisma.CartUncheckedCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageUncheckedCreateNestedManyWithoutUserInput;
    addresses?: Prisma.AddressUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutReviewsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutReviewsInput, Prisma.UserUncheckedCreateWithoutReviewsInput>;
};
export type UserUpsertWithoutReviewsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutReviewsInput, Prisma.UserUncheckedUpdateWithoutReviewsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutReviewsInput, Prisma.UserUncheckedCreateWithoutReviewsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutReviewsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutReviewsInput, Prisma.UserUncheckedUpdateWithoutReviewsInput>;
};
export type UserUpdateWithoutReviewsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUpdateOneWithoutUserNestedInput;
    resetPassword?: Prisma.resetPasswordUpdateOneWithoutUserNestedInput;
    wishList?: Prisma.wishListUpdateOneWithoutUserNestedInput;
    cart?: Prisma.CartUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUpdateManyWithoutUserNestedInput;
    addresses?: Prisma.AddressUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutReviewsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedUpdateOneWithoutUserNestedInput;
    resetPassword?: Prisma.resetPasswordUncheckedUpdateOneWithoutUserNestedInput;
    wishList?: Prisma.wishListUncheckedUpdateOneWithoutUserNestedInput;
    cart?: Prisma.CartUncheckedUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUncheckedUpdateManyWithoutUserNestedInput;
    addresses?: Prisma.AddressUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutWishListInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationCreateNestedOneWithoutUserInput;
    resetPassword?: Prisma.resetPasswordCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewCreateNestedManyWithoutUserInput;
    cart?: Prisma.CartCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageCreateNestedManyWithoutUserInput;
    addresses?: Prisma.AddressCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutWishListInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedCreateNestedOneWithoutUserInput;
    resetPassword?: Prisma.resetPasswordUncheckedCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewUncheckedCreateNestedManyWithoutUserInput;
    cart?: Prisma.CartUncheckedCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageUncheckedCreateNestedManyWithoutUserInput;
    addresses?: Prisma.AddressUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutWishListInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutWishListInput, Prisma.UserUncheckedCreateWithoutWishListInput>;
};
export type UserUpsertWithoutWishListInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutWishListInput, Prisma.UserUncheckedUpdateWithoutWishListInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutWishListInput, Prisma.UserUncheckedCreateWithoutWishListInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutWishListInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutWishListInput, Prisma.UserUncheckedUpdateWithoutWishListInput>;
};
export type UserUpdateWithoutWishListInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUpdateOneWithoutUserNestedInput;
    resetPassword?: Prisma.resetPasswordUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUpdateManyWithoutUserNestedInput;
    cart?: Prisma.CartUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUpdateManyWithoutUserNestedInput;
    addresses?: Prisma.AddressUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutWishListInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedUpdateOneWithoutUserNestedInput;
    resetPassword?: Prisma.resetPasswordUncheckedUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUncheckedUpdateManyWithoutUserNestedInput;
    cart?: Prisma.CartUncheckedUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUncheckedUpdateManyWithoutUserNestedInput;
    addresses?: Prisma.AddressUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutCartInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationCreateNestedOneWithoutUserInput;
    resetPassword?: Prisma.resetPasswordCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewCreateNestedManyWithoutUserInput;
    wishList?: Prisma.wishListCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageCreateNestedManyWithoutUserInput;
    addresses?: Prisma.AddressCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutCartInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedCreateNestedOneWithoutUserInput;
    resetPassword?: Prisma.resetPasswordUncheckedCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewUncheckedCreateNestedManyWithoutUserInput;
    wishList?: Prisma.wishListUncheckedCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageUncheckedCreateNestedManyWithoutUserInput;
    addresses?: Prisma.AddressUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutCartInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutCartInput, Prisma.UserUncheckedCreateWithoutCartInput>;
};
export type UserUpsertWithoutCartInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutCartInput, Prisma.UserUncheckedUpdateWithoutCartInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutCartInput, Prisma.UserUncheckedCreateWithoutCartInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutCartInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutCartInput, Prisma.UserUncheckedUpdateWithoutCartInput>;
};
export type UserUpdateWithoutCartInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUpdateOneWithoutUserNestedInput;
    resetPassword?: Prisma.resetPasswordUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUpdateManyWithoutUserNestedInput;
    wishList?: Prisma.wishListUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUpdateManyWithoutUserNestedInput;
    addresses?: Prisma.AddressUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutCartInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedUpdateOneWithoutUserNestedInput;
    resetPassword?: Prisma.resetPasswordUncheckedUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUncheckedUpdateManyWithoutUserNestedInput;
    wishList?: Prisma.wishListUncheckedUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUncheckedUpdateManyWithoutUserNestedInput;
    addresses?: Prisma.AddressUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutCouponUsageInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationCreateNestedOneWithoutUserInput;
    resetPassword?: Prisma.resetPasswordCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewCreateNestedManyWithoutUserInput;
    wishList?: Prisma.wishListCreateNestedOneWithoutUserInput;
    cart?: Prisma.CartCreateNestedOneWithoutUserInput;
    addresses?: Prisma.AddressCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutCouponUsageInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedCreateNestedOneWithoutUserInput;
    resetPassword?: Prisma.resetPasswordUncheckedCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewUncheckedCreateNestedManyWithoutUserInput;
    wishList?: Prisma.wishListUncheckedCreateNestedOneWithoutUserInput;
    cart?: Prisma.CartUncheckedCreateNestedOneWithoutUserInput;
    addresses?: Prisma.AddressUncheckedCreateNestedManyWithoutUserInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutCouponUsageInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutCouponUsageInput, Prisma.UserUncheckedCreateWithoutCouponUsageInput>;
};
export type UserUpsertWithoutCouponUsageInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutCouponUsageInput, Prisma.UserUncheckedUpdateWithoutCouponUsageInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutCouponUsageInput, Prisma.UserUncheckedCreateWithoutCouponUsageInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutCouponUsageInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutCouponUsageInput, Prisma.UserUncheckedUpdateWithoutCouponUsageInput>;
};
export type UserUpdateWithoutCouponUsageInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUpdateOneWithoutUserNestedInput;
    resetPassword?: Prisma.resetPasswordUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUpdateManyWithoutUserNestedInput;
    wishList?: Prisma.wishListUpdateOneWithoutUserNestedInput;
    cart?: Prisma.CartUpdateOneWithoutUserNestedInput;
    addresses?: Prisma.AddressUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutCouponUsageInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedUpdateOneWithoutUserNestedInput;
    resetPassword?: Prisma.resetPasswordUncheckedUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUncheckedUpdateManyWithoutUserNestedInput;
    wishList?: Prisma.wishListUncheckedUpdateOneWithoutUserNestedInput;
    cart?: Prisma.CartUncheckedUpdateOneWithoutUserNestedInput;
    addresses?: Prisma.AddressUncheckedUpdateManyWithoutUserNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutUserNestedInput;
};
export type UserCreateWithoutOrdersInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationCreateNestedOneWithoutUserInput;
    resetPassword?: Prisma.resetPasswordCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewCreateNestedManyWithoutUserInput;
    wishList?: Prisma.wishListCreateNestedOneWithoutUserInput;
    cart?: Prisma.CartCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageCreateNestedManyWithoutUserInput;
    addresses?: Prisma.AddressCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutOrdersInput = {
    id?: string;
    userName: string;
    email: string;
    phoneNumber?: string | null;
    password: string;
    role?: $Enums.userRole;
    image?: string | null;
    imagePublicId?: string | null;
    verified?: boolean;
    lastActiveAt?: Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedCreateNestedOneWithoutUserInput;
    resetPassword?: Prisma.resetPasswordUncheckedCreateNestedOneWithoutUserInput;
    reviews?: Prisma.BookReviewUncheckedCreateNestedManyWithoutUserInput;
    wishList?: Prisma.wishListUncheckedCreateNestedOneWithoutUserInput;
    cart?: Prisma.CartUncheckedCreateNestedOneWithoutUserInput;
    couponUsage?: Prisma.CouponUsageUncheckedCreateNestedManyWithoutUserInput;
    addresses?: Prisma.AddressUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutOrdersInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutOrdersInput, Prisma.UserUncheckedCreateWithoutOrdersInput>;
};
export type UserUpsertWithoutOrdersInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutOrdersInput, Prisma.UserUncheckedUpdateWithoutOrdersInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutOrdersInput, Prisma.UserUncheckedCreateWithoutOrdersInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutOrdersInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutOrdersInput, Prisma.UserUncheckedUpdateWithoutOrdersInput>;
};
export type UserUpdateWithoutOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUpdateOneWithoutUserNestedInput;
    resetPassword?: Prisma.resetPasswordUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUpdateManyWithoutUserNestedInput;
    wishList?: Prisma.wishListUpdateOneWithoutUserNestedInput;
    cart?: Prisma.CartUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUpdateManyWithoutUserNestedInput;
    addresses?: Prisma.AddressUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userName?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    phoneNumber?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    password?: Prisma.StringFieldUpdateOperationsInput | string;
    role?: Prisma.EnumuserRoleFieldUpdateOperationsInput | $Enums.userRole;
    image?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    imagePublicId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    emailVerification?: Prisma.emailVerificationUncheckedUpdateOneWithoutUserNestedInput;
    resetPassword?: Prisma.resetPasswordUncheckedUpdateOneWithoutUserNestedInput;
    reviews?: Prisma.BookReviewUncheckedUpdateManyWithoutUserNestedInput;
    wishList?: Prisma.wishListUncheckedUpdateOneWithoutUserNestedInput;
    cart?: Prisma.CartUncheckedUpdateOneWithoutUserNestedInput;
    couponUsage?: Prisma.CouponUsageUncheckedUpdateManyWithoutUserNestedInput;
    addresses?: Prisma.AddressUncheckedUpdateManyWithoutUserNestedInput;
};
/**
 * Count Type UserCountOutputType
 */
export type UserCountOutputType = {
    reviews: number;
    couponUsage: number;
    addresses: number;
    orders: number;
};
export type UserCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    reviews?: boolean | UserCountOutputTypeCountReviewsArgs;
    couponUsage?: boolean | UserCountOutputTypeCountCouponUsageArgs;
    addresses?: boolean | UserCountOutputTypeCountAddressesArgs;
    orders?: boolean | UserCountOutputTypeCountOrdersArgs;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: Prisma.UserCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountReviewsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookReviewWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountCouponUsageArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CouponUsageWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountAddressesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AddressWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderWhereInput;
};
export type UserSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userName?: boolean;
    email?: boolean;
    phoneNumber?: boolean;
    password?: boolean;
    role?: boolean;
    image?: boolean;
    imagePublicId?: boolean;
    verified?: boolean;
    lastActiveAt?: boolean;
    emailVerification?: boolean | Prisma.User$emailVerificationArgs<ExtArgs>;
    resetPassword?: boolean | Prisma.User$resetPasswordArgs<ExtArgs>;
    reviews?: boolean | Prisma.User$reviewsArgs<ExtArgs>;
    wishList?: boolean | Prisma.User$wishListArgs<ExtArgs>;
    cart?: boolean | Prisma.User$cartArgs<ExtArgs>;
    couponUsage?: boolean | Prisma.User$couponUsageArgs<ExtArgs>;
    addresses?: boolean | Prisma.User$addressesArgs<ExtArgs>;
    orders?: boolean | Prisma.User$ordersArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user"]>;
export type UserSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userName?: boolean;
    email?: boolean;
    phoneNumber?: boolean;
    password?: boolean;
    role?: boolean;
    image?: boolean;
    imagePublicId?: boolean;
    verified?: boolean;
    lastActiveAt?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userName?: boolean;
    email?: boolean;
    phoneNumber?: boolean;
    password?: boolean;
    role?: boolean;
    image?: boolean;
    imagePublicId?: boolean;
    verified?: boolean;
    lastActiveAt?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectScalar = {
    id?: boolean;
    userName?: boolean;
    email?: boolean;
    phoneNumber?: boolean;
    password?: boolean;
    role?: boolean;
    image?: boolean;
    imagePublicId?: boolean;
    verified?: boolean;
    lastActiveAt?: boolean;
};
export type UserOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userName" | "email" | "phoneNumber" | "password" | "role" | "image" | "imagePublicId" | "verified" | "lastActiveAt", ExtArgs["result"]["user"]>;
export type UserInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    emailVerification?: boolean | Prisma.User$emailVerificationArgs<ExtArgs>;
    resetPassword?: boolean | Prisma.User$resetPasswordArgs<ExtArgs>;
    reviews?: boolean | Prisma.User$reviewsArgs<ExtArgs>;
    wishList?: boolean | Prisma.User$wishListArgs<ExtArgs>;
    cart?: boolean | Prisma.User$cartArgs<ExtArgs>;
    couponUsage?: boolean | Prisma.User$couponUsageArgs<ExtArgs>;
    addresses?: boolean | Prisma.User$addressesArgs<ExtArgs>;
    orders?: boolean | Prisma.User$ordersArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
};
export type UserIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type UserIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $UserPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "User";
    objects: {
        emailVerification: Prisma.$emailVerificationPayload<ExtArgs> | null;
        resetPassword: Prisma.$resetPasswordPayload<ExtArgs> | null;
        reviews: Prisma.$BookReviewPayload<ExtArgs>[];
        wishList: Prisma.$wishListPayload<ExtArgs> | null;
        cart: Prisma.$CartPayload<ExtArgs> | null;
        couponUsage: Prisma.$CouponUsagePayload<ExtArgs>[];
        addresses: Prisma.$AddressPayload<ExtArgs>[];
        orders: Prisma.$OrderPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userName: string;
        email: string;
        phoneNumber: string | null;
        password: string;
        role: $Enums.userRole;
        image: string | null;
        imagePublicId: string | null;
        verified: boolean;
        lastActiveAt: Date;
    }, ExtArgs["result"]["user"]>;
    composites: {};
};
export type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UserPayload, S>;
export type UserCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UserCountAggregateInputType | true;
};
export interface UserDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['User'];
        meta: {
            name: 'User';
        };
    };
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: Prisma.SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: Prisma.SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     *
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     *
     */
    findMany<T extends UserFindManyArgs>(args?: Prisma.SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     *
     */
    create<T extends UserCreateArgs>(args: Prisma.SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends UserCreateManyArgs>(args?: Prisma.SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     *
     */
    delete<T extends UserDeleteArgs>(args: Prisma.SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends UserUpdateArgs>(args: Prisma.SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: Prisma.SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends UserUpdateManyArgs>(args: Prisma.SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: Prisma.SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(args?: Prisma.Subset<T, UserCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UserCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Prisma.Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>;
    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends UserGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: UserGroupByArgs['orderBy'];
    } : {
        orderBy?: UserGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the User model
     */
    readonly fields: UserFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for User.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__UserClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    emailVerification<T extends Prisma.User$emailVerificationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$emailVerificationArgs<ExtArgs>>): Prisma.Prisma__emailVerificationClient<runtime.Types.Result.GetResult<Prisma.$emailVerificationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    resetPassword<T extends Prisma.User$resetPasswordArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$resetPasswordArgs<ExtArgs>>): Prisma.Prisma__resetPasswordClient<runtime.Types.Result.GetResult<Prisma.$resetPasswordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    reviews<T extends Prisma.User$reviewsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$reviewsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookReviewPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    wishList<T extends Prisma.User$wishListArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$wishListArgs<ExtArgs>>): Prisma.Prisma__wishListClient<runtime.Types.Result.GetResult<Prisma.$wishListPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    cart<T extends Prisma.User$cartArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$cartArgs<ExtArgs>>): Prisma.Prisma__CartClient<runtime.Types.Result.GetResult<Prisma.$CartPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    couponUsage<T extends Prisma.User$couponUsageArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$couponUsageArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CouponUsagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    addresses<T extends Prisma.User$addressesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$addressesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AddressPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    orders<T extends Prisma.User$ordersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the User model
 */
export interface UserFieldRefs {
    readonly id: Prisma.FieldRef<"User", 'String'>;
    readonly userName: Prisma.FieldRef<"User", 'String'>;
    readonly email: Prisma.FieldRef<"User", 'String'>;
    readonly phoneNumber: Prisma.FieldRef<"User", 'String'>;
    readonly password: Prisma.FieldRef<"User", 'String'>;
    readonly role: Prisma.FieldRef<"User", 'userRole'>;
    readonly image: Prisma.FieldRef<"User", 'String'>;
    readonly imagePublicId: Prisma.FieldRef<"User", 'String'>;
    readonly verified: Prisma.FieldRef<"User", 'Boolean'>;
    readonly lastActiveAt: Prisma.FieldRef<"User", 'DateTime'>;
}
/**
 * User findUnique
 */
export type UserFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User findUniqueOrThrow
 */
export type UserFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User findFirst
 */
export type UserFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Users.
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Users.
     */
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * User findFirstOrThrow
 */
export type UserFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Users.
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Users.
     */
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * User findMany
 */
export type UserFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which Users to fetch.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Users.
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Users.
     */
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * User create
 */
export type UserCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * The data needed to create a User.
     */
    data: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
};
/**
 * User createMany
 */
export type UserCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * User createManyAndReturn
 */
export type UserCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * The data used to create many Users.
     */
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * User update
 */
export type UserUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * The data needed to update a User.
     */
    data: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
    /**
     * Choose, which User to update.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User updateMany
 */
export type UserUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    /**
     * Filter which Users to update
     */
    where?: Prisma.UserWhereInput;
    /**
     * Limit how many Users to update.
     */
    limit?: number;
};
/**
 * User updateManyAndReturn
 */
export type UserUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * The data used to update Users.
     */
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    /**
     * Filter which Users to update
     */
    where?: Prisma.UserWhereInput;
    /**
     * Limit how many Users to update.
     */
    limit?: number;
};
/**
 * User upsert
 */
export type UserUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: Prisma.UserWhereUniqueInput;
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
};
/**
 * User delete
 */
export type UserDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter which User to delete.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User deleteMany
 */
export type UserDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: Prisma.UserWhereInput;
    /**
     * Limit how many Users to delete.
     */
    limit?: number;
};
/**
 * User.emailVerification
 */
export type User$emailVerificationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the emailVerification
     */
    select?: Prisma.emailVerificationSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the emailVerification
     */
    omit?: Prisma.emailVerificationOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.emailVerificationInclude<ExtArgs> | null;
    where?: Prisma.emailVerificationWhereInput;
};
/**
 * User.resetPassword
 */
export type User$resetPasswordArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the resetPassword
     */
    select?: Prisma.resetPasswordSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the resetPassword
     */
    omit?: Prisma.resetPasswordOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.resetPasswordInclude<ExtArgs> | null;
    where?: Prisma.resetPasswordWhereInput;
};
/**
 * User.reviews
 */
export type User$reviewsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookReview
     */
    select?: Prisma.BookReviewSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the BookReview
     */
    omit?: Prisma.BookReviewOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BookReviewInclude<ExtArgs> | null;
    where?: Prisma.BookReviewWhereInput;
    orderBy?: Prisma.BookReviewOrderByWithRelationInput | Prisma.BookReviewOrderByWithRelationInput[];
    cursor?: Prisma.BookReviewWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BookReviewScalarFieldEnum | Prisma.BookReviewScalarFieldEnum[];
};
/**
 * User.wishList
 */
export type User$wishListArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wishList
     */
    select?: Prisma.wishListSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the wishList
     */
    omit?: Prisma.wishListOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.wishListInclude<ExtArgs> | null;
    where?: Prisma.wishListWhereInput;
};
/**
 * User.cart
 */
export type User$cartArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Cart
     */
    select?: Prisma.CartSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Cart
     */
    omit?: Prisma.CartOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CartInclude<ExtArgs> | null;
    where?: Prisma.CartWhereInput;
};
/**
 * User.couponUsage
 */
export type User$couponUsageArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CouponUsage
     */
    select?: Prisma.CouponUsageSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the CouponUsage
     */
    omit?: Prisma.CouponUsageOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.CouponUsageInclude<ExtArgs> | null;
    where?: Prisma.CouponUsageWhereInput;
    orderBy?: Prisma.CouponUsageOrderByWithRelationInput | Prisma.CouponUsageOrderByWithRelationInput[];
    cursor?: Prisma.CouponUsageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CouponUsageScalarFieldEnum | Prisma.CouponUsageScalarFieldEnum[];
};
/**
 * User.addresses
 */
export type User$addressesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Address
     */
    select?: Prisma.AddressSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Address
     */
    omit?: Prisma.AddressOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AddressInclude<ExtArgs> | null;
    where?: Prisma.AddressWhereInput;
    orderBy?: Prisma.AddressOrderByWithRelationInput | Prisma.AddressOrderByWithRelationInput[];
    cursor?: Prisma.AddressWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AddressScalarFieldEnum | Prisma.AddressScalarFieldEnum[];
};
/**
 * User.orders
 */
export type User$ordersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: Prisma.OrderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Order
     */
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.OrderInclude<ExtArgs> | null;
    where?: Prisma.OrderWhereInput;
    orderBy?: Prisma.OrderOrderByWithRelationInput | Prisma.OrderOrderByWithRelationInput[];
    cursor?: Prisma.OrderWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OrderScalarFieldEnum | Prisma.OrderScalarFieldEnum[];
};
/**
 * User without action
 */
export type UserDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
};
//# sourceMappingURL=User.d.ts.map