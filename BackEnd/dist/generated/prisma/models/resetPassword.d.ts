import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model resetPassword
 *
 */
export type resetPasswordModel = runtime.Types.Result.DefaultSelection<Prisma.$resetPasswordPayload>;
export type AggregateResetPassword = {
    _count: ResetPasswordCountAggregateOutputType | null;
    _min: ResetPasswordMinAggregateOutputType | null;
    _max: ResetPasswordMaxAggregateOutputType | null;
};
export type ResetPasswordMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    tokenHash: string | null;
    expiresAt: Date | null;
};
export type ResetPasswordMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    tokenHash: string | null;
    expiresAt: Date | null;
};
export type ResetPasswordCountAggregateOutputType = {
    id: number;
    userId: number;
    tokenHash: number;
    expiresAt: number;
    _all: number;
};
export type ResetPasswordMinAggregateInputType = {
    id?: true;
    userId?: true;
    tokenHash?: true;
    expiresAt?: true;
};
export type ResetPasswordMaxAggregateInputType = {
    id?: true;
    userId?: true;
    tokenHash?: true;
    expiresAt?: true;
};
export type ResetPasswordCountAggregateInputType = {
    id?: true;
    userId?: true;
    tokenHash?: true;
    expiresAt?: true;
    _all?: true;
};
export type ResetPasswordAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which resetPassword to aggregate.
     */
    where?: Prisma.resetPasswordWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of resetPasswords to fetch.
     */
    orderBy?: Prisma.resetPasswordOrderByWithRelationInput | Prisma.resetPasswordOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.resetPasswordWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` resetPasswords from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` resetPasswords.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned resetPasswords
    **/
    _count?: true | ResetPasswordCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ResetPasswordMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ResetPasswordMaxAggregateInputType;
};
export type GetResetPasswordAggregateType<T extends ResetPasswordAggregateArgs> = {
    [P in keyof T & keyof AggregateResetPassword]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateResetPassword[P]> : Prisma.GetScalarType<T[P], AggregateResetPassword[P]>;
};
export type resetPasswordGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.resetPasswordWhereInput;
    orderBy?: Prisma.resetPasswordOrderByWithAggregationInput | Prisma.resetPasswordOrderByWithAggregationInput[];
    by: Prisma.ResetPasswordScalarFieldEnum[] | Prisma.ResetPasswordScalarFieldEnum;
    having?: Prisma.resetPasswordScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ResetPasswordCountAggregateInputType | true;
    _min?: ResetPasswordMinAggregateInputType;
    _max?: ResetPasswordMaxAggregateInputType;
};
export type ResetPasswordGroupByOutputType = {
    id: string;
    userId: string;
    tokenHash: string;
    expiresAt: Date;
    _count: ResetPasswordCountAggregateOutputType | null;
    _min: ResetPasswordMinAggregateOutputType | null;
    _max: ResetPasswordMaxAggregateOutputType | null;
};
export type GetResetPasswordGroupByPayload<T extends resetPasswordGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ResetPasswordGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ResetPasswordGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ResetPasswordGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ResetPasswordGroupByOutputType[P]>;
}>>;
export type resetPasswordWhereInput = {
    AND?: Prisma.resetPasswordWhereInput | Prisma.resetPasswordWhereInput[];
    OR?: Prisma.resetPasswordWhereInput[];
    NOT?: Prisma.resetPasswordWhereInput | Prisma.resetPasswordWhereInput[];
    id?: Prisma.StringFilter<"resetPassword"> | string;
    userId?: Prisma.StringFilter<"resetPassword"> | string;
    tokenHash?: Prisma.StringFilter<"resetPassword"> | string;
    expiresAt?: Prisma.DateTimeFilter<"resetPassword"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type resetPasswordOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
};
export type resetPasswordWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    userId?: string;
    tokenHash?: string;
    AND?: Prisma.resetPasswordWhereInput | Prisma.resetPasswordWhereInput[];
    OR?: Prisma.resetPasswordWhereInput[];
    NOT?: Prisma.resetPasswordWhereInput | Prisma.resetPasswordWhereInput[];
    expiresAt?: Prisma.DateTimeFilter<"resetPassword"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id" | "userId" | "tokenHash">;
export type resetPasswordOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    _count?: Prisma.resetPasswordCountOrderByAggregateInput;
    _max?: Prisma.resetPasswordMaxOrderByAggregateInput;
    _min?: Prisma.resetPasswordMinOrderByAggregateInput;
};
export type resetPasswordScalarWhereWithAggregatesInput = {
    AND?: Prisma.resetPasswordScalarWhereWithAggregatesInput | Prisma.resetPasswordScalarWhereWithAggregatesInput[];
    OR?: Prisma.resetPasswordScalarWhereWithAggregatesInput[];
    NOT?: Prisma.resetPasswordScalarWhereWithAggregatesInput | Prisma.resetPasswordScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"resetPassword"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"resetPassword"> | string;
    tokenHash?: Prisma.StringWithAggregatesFilter<"resetPassword"> | string;
    expiresAt?: Prisma.DateTimeWithAggregatesFilter<"resetPassword"> | Date | string;
};
export type resetPasswordCreateInput = {
    id?: string;
    tokenHash: string;
    expiresAt: Date | string;
    user: Prisma.UserCreateNestedOneWithoutResetPasswordInput;
};
export type resetPasswordUncheckedCreateInput = {
    id?: string;
    userId: string;
    tokenHash: string;
    expiresAt: Date | string;
};
export type resetPasswordUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutResetPasswordNestedInput;
};
export type resetPasswordUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type resetPasswordCreateManyInput = {
    id?: string;
    userId: string;
    tokenHash: string;
    expiresAt: Date | string;
};
export type resetPasswordUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type resetPasswordUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ResetPasswordNullableScalarRelationFilter = {
    is?: Prisma.resetPasswordWhereInput | null;
    isNot?: Prisma.resetPasswordWhereInput | null;
};
export type resetPasswordCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
};
export type resetPasswordMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
};
export type resetPasswordMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
};
export type resetPasswordCreateNestedOneWithoutUserInput = {
    create?: Prisma.XOR<Prisma.resetPasswordCreateWithoutUserInput, Prisma.resetPasswordUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.resetPasswordCreateOrConnectWithoutUserInput;
    connect?: Prisma.resetPasswordWhereUniqueInput;
};
export type resetPasswordUncheckedCreateNestedOneWithoutUserInput = {
    create?: Prisma.XOR<Prisma.resetPasswordCreateWithoutUserInput, Prisma.resetPasswordUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.resetPasswordCreateOrConnectWithoutUserInput;
    connect?: Prisma.resetPasswordWhereUniqueInput;
};
export type resetPasswordUpdateOneWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.resetPasswordCreateWithoutUserInput, Prisma.resetPasswordUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.resetPasswordCreateOrConnectWithoutUserInput;
    upsert?: Prisma.resetPasswordUpsertWithoutUserInput;
    disconnect?: Prisma.resetPasswordWhereInput | boolean;
    delete?: Prisma.resetPasswordWhereInput | boolean;
    connect?: Prisma.resetPasswordWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.resetPasswordUpdateToOneWithWhereWithoutUserInput, Prisma.resetPasswordUpdateWithoutUserInput>, Prisma.resetPasswordUncheckedUpdateWithoutUserInput>;
};
export type resetPasswordUncheckedUpdateOneWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.resetPasswordCreateWithoutUserInput, Prisma.resetPasswordUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.resetPasswordCreateOrConnectWithoutUserInput;
    upsert?: Prisma.resetPasswordUpsertWithoutUserInput;
    disconnect?: Prisma.resetPasswordWhereInput | boolean;
    delete?: Prisma.resetPasswordWhereInput | boolean;
    connect?: Prisma.resetPasswordWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.resetPasswordUpdateToOneWithWhereWithoutUserInput, Prisma.resetPasswordUpdateWithoutUserInput>, Prisma.resetPasswordUncheckedUpdateWithoutUserInput>;
};
export type resetPasswordCreateWithoutUserInput = {
    id?: string;
    tokenHash: string;
    expiresAt: Date | string;
};
export type resetPasswordUncheckedCreateWithoutUserInput = {
    id?: string;
    tokenHash: string;
    expiresAt: Date | string;
};
export type resetPasswordCreateOrConnectWithoutUserInput = {
    where: Prisma.resetPasswordWhereUniqueInput;
    create: Prisma.XOR<Prisma.resetPasswordCreateWithoutUserInput, Prisma.resetPasswordUncheckedCreateWithoutUserInput>;
};
export type resetPasswordUpsertWithoutUserInput = {
    update: Prisma.XOR<Prisma.resetPasswordUpdateWithoutUserInput, Prisma.resetPasswordUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.resetPasswordCreateWithoutUserInput, Prisma.resetPasswordUncheckedCreateWithoutUserInput>;
    where?: Prisma.resetPasswordWhereInput;
};
export type resetPasswordUpdateToOneWithWhereWithoutUserInput = {
    where?: Prisma.resetPasswordWhereInput;
    data: Prisma.XOR<Prisma.resetPasswordUpdateWithoutUserInput, Prisma.resetPasswordUncheckedUpdateWithoutUserInput>;
};
export type resetPasswordUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type resetPasswordUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type resetPasswordSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    tokenHash?: boolean;
    expiresAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["resetPassword"]>;
export type resetPasswordSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    tokenHash?: boolean;
    expiresAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["resetPassword"]>;
export type resetPasswordSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    tokenHash?: boolean;
    expiresAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["resetPassword"]>;
export type resetPasswordSelectScalar = {
    id?: boolean;
    userId?: boolean;
    tokenHash?: boolean;
    expiresAt?: boolean;
};
export type resetPasswordOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "tokenHash" | "expiresAt", ExtArgs["result"]["resetPassword"]>;
export type resetPasswordInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type resetPasswordIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type resetPasswordIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $resetPasswordPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "resetPassword";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        tokenHash: string;
        expiresAt: Date;
    }, ExtArgs["result"]["resetPassword"]>;
    composites: {};
};
export type resetPasswordGetPayload<S extends boolean | null | undefined | resetPasswordDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$resetPasswordPayload, S>;
export type resetPasswordCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<resetPasswordFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ResetPasswordCountAggregateInputType | true;
};
export interface resetPasswordDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['resetPassword'];
        meta: {
            name: 'resetPassword';
        };
    };
    /**
     * Find zero or one ResetPassword that matches the filter.
     * @param {resetPasswordFindUniqueArgs} args - Arguments to find a ResetPassword
     * @example
     * // Get one ResetPassword
     * const resetPassword = await prisma.resetPassword.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends resetPasswordFindUniqueArgs>(args: Prisma.SelectSubset<T, resetPasswordFindUniqueArgs<ExtArgs>>): Prisma.Prisma__resetPasswordClient<runtime.Types.Result.GetResult<Prisma.$resetPasswordPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one ResetPassword that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {resetPasswordFindUniqueOrThrowArgs} args - Arguments to find a ResetPassword
     * @example
     * // Get one ResetPassword
     * const resetPassword = await prisma.resetPassword.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends resetPasswordFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, resetPasswordFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__resetPasswordClient<runtime.Types.Result.GetResult<Prisma.$resetPasswordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ResetPassword that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {resetPasswordFindFirstArgs} args - Arguments to find a ResetPassword
     * @example
     * // Get one ResetPassword
     * const resetPassword = await prisma.resetPassword.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends resetPasswordFindFirstArgs>(args?: Prisma.SelectSubset<T, resetPasswordFindFirstArgs<ExtArgs>>): Prisma.Prisma__resetPasswordClient<runtime.Types.Result.GetResult<Prisma.$resetPasswordPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ResetPassword that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {resetPasswordFindFirstOrThrowArgs} args - Arguments to find a ResetPassword
     * @example
     * // Get one ResetPassword
     * const resetPassword = await prisma.resetPassword.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends resetPasswordFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, resetPasswordFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__resetPasswordClient<runtime.Types.Result.GetResult<Prisma.$resetPasswordPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more ResetPasswords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {resetPasswordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ResetPasswords
     * const resetPasswords = await prisma.resetPassword.findMany()
     *
     * // Get first 10 ResetPasswords
     * const resetPasswords = await prisma.resetPassword.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const resetPasswordWithIdOnly = await prisma.resetPassword.findMany({ select: { id: true } })
     *
     */
    findMany<T extends resetPasswordFindManyArgs>(args?: Prisma.SelectSubset<T, resetPasswordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$resetPasswordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a ResetPassword.
     * @param {resetPasswordCreateArgs} args - Arguments to create a ResetPassword.
     * @example
     * // Create one ResetPassword
     * const ResetPassword = await prisma.resetPassword.create({
     *   data: {
     *     // ... data to create a ResetPassword
     *   }
     * })
     *
     */
    create<T extends resetPasswordCreateArgs>(args: Prisma.SelectSubset<T, resetPasswordCreateArgs<ExtArgs>>): Prisma.Prisma__resetPasswordClient<runtime.Types.Result.GetResult<Prisma.$resetPasswordPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many ResetPasswords.
     * @param {resetPasswordCreateManyArgs} args - Arguments to create many ResetPasswords.
     * @example
     * // Create many ResetPasswords
     * const resetPassword = await prisma.resetPassword.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends resetPasswordCreateManyArgs>(args?: Prisma.SelectSubset<T, resetPasswordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many ResetPasswords and returns the data saved in the database.
     * @param {resetPasswordCreateManyAndReturnArgs} args - Arguments to create many ResetPasswords.
     * @example
     * // Create many ResetPasswords
     * const resetPassword = await prisma.resetPassword.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many ResetPasswords and only return the `id`
     * const resetPasswordWithIdOnly = await prisma.resetPassword.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends resetPasswordCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, resetPasswordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$resetPasswordPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a ResetPassword.
     * @param {resetPasswordDeleteArgs} args - Arguments to delete one ResetPassword.
     * @example
     * // Delete one ResetPassword
     * const ResetPassword = await prisma.resetPassword.delete({
     *   where: {
     *     // ... filter to delete one ResetPassword
     *   }
     * })
     *
     */
    delete<T extends resetPasswordDeleteArgs>(args: Prisma.SelectSubset<T, resetPasswordDeleteArgs<ExtArgs>>): Prisma.Prisma__resetPasswordClient<runtime.Types.Result.GetResult<Prisma.$resetPasswordPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one ResetPassword.
     * @param {resetPasswordUpdateArgs} args - Arguments to update one ResetPassword.
     * @example
     * // Update one ResetPassword
     * const resetPassword = await prisma.resetPassword.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends resetPasswordUpdateArgs>(args: Prisma.SelectSubset<T, resetPasswordUpdateArgs<ExtArgs>>): Prisma.Prisma__resetPasswordClient<runtime.Types.Result.GetResult<Prisma.$resetPasswordPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more ResetPasswords.
     * @param {resetPasswordDeleteManyArgs} args - Arguments to filter ResetPasswords to delete.
     * @example
     * // Delete a few ResetPasswords
     * const { count } = await prisma.resetPassword.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends resetPasswordDeleteManyArgs>(args?: Prisma.SelectSubset<T, resetPasswordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ResetPasswords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {resetPasswordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ResetPasswords
     * const resetPassword = await prisma.resetPassword.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends resetPasswordUpdateManyArgs>(args: Prisma.SelectSubset<T, resetPasswordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ResetPasswords and returns the data updated in the database.
     * @param {resetPasswordUpdateManyAndReturnArgs} args - Arguments to update many ResetPasswords.
     * @example
     * // Update many ResetPasswords
     * const resetPassword = await prisma.resetPassword.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more ResetPasswords and only return the `id`
     * const resetPasswordWithIdOnly = await prisma.resetPassword.updateManyAndReturn({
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
    updateManyAndReturn<T extends resetPasswordUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, resetPasswordUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$resetPasswordPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one ResetPassword.
     * @param {resetPasswordUpsertArgs} args - Arguments to update or create a ResetPassword.
     * @example
     * // Update or create a ResetPassword
     * const resetPassword = await prisma.resetPassword.upsert({
     *   create: {
     *     // ... data to create a ResetPassword
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ResetPassword we want to update
     *   }
     * })
     */
    upsert<T extends resetPasswordUpsertArgs>(args: Prisma.SelectSubset<T, resetPasswordUpsertArgs<ExtArgs>>): Prisma.Prisma__resetPasswordClient<runtime.Types.Result.GetResult<Prisma.$resetPasswordPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of ResetPasswords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {resetPasswordCountArgs} args - Arguments to filter ResetPasswords to count.
     * @example
     * // Count the number of ResetPasswords
     * const count = await prisma.resetPassword.count({
     *   where: {
     *     // ... the filter for the ResetPasswords we want to count
     *   }
     * })
    **/
    count<T extends resetPasswordCountArgs>(args?: Prisma.Subset<T, resetPasswordCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ResetPasswordCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a ResetPassword.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ResetPasswordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ResetPasswordAggregateArgs>(args: Prisma.Subset<T, ResetPasswordAggregateArgs>): Prisma.PrismaPromise<GetResetPasswordAggregateType<T>>;
    /**
     * Group by ResetPassword.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {resetPasswordGroupByArgs} args - Group by arguments.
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
    groupBy<T extends resetPasswordGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: resetPasswordGroupByArgs['orderBy'];
    } : {
        orderBy?: resetPasswordGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, resetPasswordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetResetPasswordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the resetPassword model
     */
    readonly fields: resetPasswordFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for resetPassword.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__resetPasswordClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the resetPassword model
 */
export interface resetPasswordFieldRefs {
    readonly id: Prisma.FieldRef<"resetPassword", 'String'>;
    readonly userId: Prisma.FieldRef<"resetPassword", 'String'>;
    readonly tokenHash: Prisma.FieldRef<"resetPassword", 'String'>;
    readonly expiresAt: Prisma.FieldRef<"resetPassword", 'DateTime'>;
}
/**
 * resetPassword findUnique
 */
export type resetPasswordFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which resetPassword to fetch.
     */
    where: Prisma.resetPasswordWhereUniqueInput;
};
/**
 * resetPassword findUniqueOrThrow
 */
export type resetPasswordFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which resetPassword to fetch.
     */
    where: Prisma.resetPasswordWhereUniqueInput;
};
/**
 * resetPassword findFirst
 */
export type resetPasswordFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which resetPassword to fetch.
     */
    where?: Prisma.resetPasswordWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of resetPasswords to fetch.
     */
    orderBy?: Prisma.resetPasswordOrderByWithRelationInput | Prisma.resetPasswordOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for resetPasswords.
     */
    cursor?: Prisma.resetPasswordWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` resetPasswords from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` resetPasswords.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of resetPasswords.
     */
    distinct?: Prisma.ResetPasswordScalarFieldEnum | Prisma.ResetPasswordScalarFieldEnum[];
};
/**
 * resetPassword findFirstOrThrow
 */
export type resetPasswordFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which resetPassword to fetch.
     */
    where?: Prisma.resetPasswordWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of resetPasswords to fetch.
     */
    orderBy?: Prisma.resetPasswordOrderByWithRelationInput | Prisma.resetPasswordOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for resetPasswords.
     */
    cursor?: Prisma.resetPasswordWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` resetPasswords from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` resetPasswords.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of resetPasswords.
     */
    distinct?: Prisma.ResetPasswordScalarFieldEnum | Prisma.ResetPasswordScalarFieldEnum[];
};
/**
 * resetPassword findMany
 */
export type resetPasswordFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which resetPasswords to fetch.
     */
    where?: Prisma.resetPasswordWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of resetPasswords to fetch.
     */
    orderBy?: Prisma.resetPasswordOrderByWithRelationInput | Prisma.resetPasswordOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing resetPasswords.
     */
    cursor?: Prisma.resetPasswordWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` resetPasswords from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` resetPasswords.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of resetPasswords.
     */
    distinct?: Prisma.ResetPasswordScalarFieldEnum | Prisma.ResetPasswordScalarFieldEnum[];
};
/**
 * resetPassword create
 */
export type resetPasswordCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a resetPassword.
     */
    data: Prisma.XOR<Prisma.resetPasswordCreateInput, Prisma.resetPasswordUncheckedCreateInput>;
};
/**
 * resetPassword createMany
 */
export type resetPasswordCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many resetPasswords.
     */
    data: Prisma.resetPasswordCreateManyInput | Prisma.resetPasswordCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * resetPassword createManyAndReturn
 */
export type resetPasswordCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the resetPassword
     */
    select?: Prisma.resetPasswordSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the resetPassword
     */
    omit?: Prisma.resetPasswordOmit<ExtArgs> | null;
    /**
     * The data used to create many resetPasswords.
     */
    data: Prisma.resetPasswordCreateManyInput | Prisma.resetPasswordCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.resetPasswordIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * resetPassword update
 */
export type resetPasswordUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a resetPassword.
     */
    data: Prisma.XOR<Prisma.resetPasswordUpdateInput, Prisma.resetPasswordUncheckedUpdateInput>;
    /**
     * Choose, which resetPassword to update.
     */
    where: Prisma.resetPasswordWhereUniqueInput;
};
/**
 * resetPassword updateMany
 */
export type resetPasswordUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update resetPasswords.
     */
    data: Prisma.XOR<Prisma.resetPasswordUpdateManyMutationInput, Prisma.resetPasswordUncheckedUpdateManyInput>;
    /**
     * Filter which resetPasswords to update
     */
    where?: Prisma.resetPasswordWhereInput;
    /**
     * Limit how many resetPasswords to update.
     */
    limit?: number;
};
/**
 * resetPassword updateManyAndReturn
 */
export type resetPasswordUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the resetPassword
     */
    select?: Prisma.resetPasswordSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the resetPassword
     */
    omit?: Prisma.resetPasswordOmit<ExtArgs> | null;
    /**
     * The data used to update resetPasswords.
     */
    data: Prisma.XOR<Prisma.resetPasswordUpdateManyMutationInput, Prisma.resetPasswordUncheckedUpdateManyInput>;
    /**
     * Filter which resetPasswords to update
     */
    where?: Prisma.resetPasswordWhereInput;
    /**
     * Limit how many resetPasswords to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.resetPasswordIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * resetPassword upsert
 */
export type resetPasswordUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the resetPassword to update in case it exists.
     */
    where: Prisma.resetPasswordWhereUniqueInput;
    /**
     * In case the resetPassword found by the `where` argument doesn't exist, create a new resetPassword with this data.
     */
    create: Prisma.XOR<Prisma.resetPasswordCreateInput, Prisma.resetPasswordUncheckedCreateInput>;
    /**
     * In case the resetPassword was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.resetPasswordUpdateInput, Prisma.resetPasswordUncheckedUpdateInput>;
};
/**
 * resetPassword delete
 */
export type resetPasswordDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which resetPassword to delete.
     */
    where: Prisma.resetPasswordWhereUniqueInput;
};
/**
 * resetPassword deleteMany
 */
export type resetPasswordDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which resetPasswords to delete
     */
    where?: Prisma.resetPasswordWhereInput;
    /**
     * Limit how many resetPasswords to delete.
     */
    limit?: number;
};
/**
 * resetPassword without action
 */
export type resetPasswordDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=resetPassword.d.ts.map