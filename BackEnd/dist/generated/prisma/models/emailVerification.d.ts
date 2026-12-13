import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model emailVerification
 *
 */
export type emailVerificationModel = runtime.Types.Result.DefaultSelection<Prisma.$emailVerificationPayload>;
export type AggregateEmailVerification = {
    _count: EmailVerificationCountAggregateOutputType | null;
    _min: EmailVerificationMinAggregateOutputType | null;
    _max: EmailVerificationMaxAggregateOutputType | null;
};
export type EmailVerificationMinAggregateOutputType = {
    userId: string | null;
    tokenHash: string | null;
    expiresAt: Date | null;
};
export type EmailVerificationMaxAggregateOutputType = {
    userId: string | null;
    tokenHash: string | null;
    expiresAt: Date | null;
};
export type EmailVerificationCountAggregateOutputType = {
    userId: number;
    tokenHash: number;
    expiresAt: number;
    _all: number;
};
export type EmailVerificationMinAggregateInputType = {
    userId?: true;
    tokenHash?: true;
    expiresAt?: true;
};
export type EmailVerificationMaxAggregateInputType = {
    userId?: true;
    tokenHash?: true;
    expiresAt?: true;
};
export type EmailVerificationCountAggregateInputType = {
    userId?: true;
    tokenHash?: true;
    expiresAt?: true;
    _all?: true;
};
export type EmailVerificationAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which emailVerification to aggregate.
     */
    where?: Prisma.emailVerificationWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of emailVerifications to fetch.
     */
    orderBy?: Prisma.emailVerificationOrderByWithRelationInput | Prisma.emailVerificationOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.emailVerificationWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` emailVerifications from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` emailVerifications.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned emailVerifications
    **/
    _count?: true | EmailVerificationCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: EmailVerificationMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: EmailVerificationMaxAggregateInputType;
};
export type GetEmailVerificationAggregateType<T extends EmailVerificationAggregateArgs> = {
    [P in keyof T & keyof AggregateEmailVerification]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEmailVerification[P]> : Prisma.GetScalarType<T[P], AggregateEmailVerification[P]>;
};
export type emailVerificationGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.emailVerificationWhereInput;
    orderBy?: Prisma.emailVerificationOrderByWithAggregationInput | Prisma.emailVerificationOrderByWithAggregationInput[];
    by: Prisma.EmailVerificationScalarFieldEnum[] | Prisma.EmailVerificationScalarFieldEnum;
    having?: Prisma.emailVerificationScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EmailVerificationCountAggregateInputType | true;
    _min?: EmailVerificationMinAggregateInputType;
    _max?: EmailVerificationMaxAggregateInputType;
};
export type EmailVerificationGroupByOutputType = {
    userId: string;
    tokenHash: string;
    expiresAt: Date;
    _count: EmailVerificationCountAggregateOutputType | null;
    _min: EmailVerificationMinAggregateOutputType | null;
    _max: EmailVerificationMaxAggregateOutputType | null;
};
export type GetEmailVerificationGroupByPayload<T extends emailVerificationGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EmailVerificationGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EmailVerificationGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EmailVerificationGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EmailVerificationGroupByOutputType[P]>;
}>>;
export type emailVerificationWhereInput = {
    AND?: Prisma.emailVerificationWhereInput | Prisma.emailVerificationWhereInput[];
    OR?: Prisma.emailVerificationWhereInput[];
    NOT?: Prisma.emailVerificationWhereInput | Prisma.emailVerificationWhereInput[];
    userId?: Prisma.StringFilter<"emailVerification"> | string;
    tokenHash?: Prisma.StringFilter<"emailVerification"> | string;
    expiresAt?: Prisma.DateTimeFilter<"emailVerification"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type emailVerificationOrderByWithRelationInput = {
    userId?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
};
export type emailVerificationWhereUniqueInput = Prisma.AtLeast<{
    userId?: string;
    tokenHash?: string;
    AND?: Prisma.emailVerificationWhereInput | Prisma.emailVerificationWhereInput[];
    OR?: Prisma.emailVerificationWhereInput[];
    NOT?: Prisma.emailVerificationWhereInput | Prisma.emailVerificationWhereInput[];
    expiresAt?: Prisma.DateTimeFilter<"emailVerification"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "userId" | "tokenHash">;
export type emailVerificationOrderByWithAggregationInput = {
    userId?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    _count?: Prisma.emailVerificationCountOrderByAggregateInput;
    _max?: Prisma.emailVerificationMaxOrderByAggregateInput;
    _min?: Prisma.emailVerificationMinOrderByAggregateInput;
};
export type emailVerificationScalarWhereWithAggregatesInput = {
    AND?: Prisma.emailVerificationScalarWhereWithAggregatesInput | Prisma.emailVerificationScalarWhereWithAggregatesInput[];
    OR?: Prisma.emailVerificationScalarWhereWithAggregatesInput[];
    NOT?: Prisma.emailVerificationScalarWhereWithAggregatesInput | Prisma.emailVerificationScalarWhereWithAggregatesInput[];
    userId?: Prisma.StringWithAggregatesFilter<"emailVerification"> | string;
    tokenHash?: Prisma.StringWithAggregatesFilter<"emailVerification"> | string;
    expiresAt?: Prisma.DateTimeWithAggregatesFilter<"emailVerification"> | Date | string;
};
export type emailVerificationCreateInput = {
    tokenHash: string;
    expiresAt: Date | string;
    user: Prisma.UserCreateNestedOneWithoutEmailVerificationInput;
};
export type emailVerificationUncheckedCreateInput = {
    userId: string;
    tokenHash: string;
    expiresAt: Date | string;
};
export type emailVerificationUpdateInput = {
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutEmailVerificationNestedInput;
};
export type emailVerificationUncheckedUpdateInput = {
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type emailVerificationCreateManyInput = {
    userId: string;
    tokenHash: string;
    expiresAt: Date | string;
};
export type emailVerificationUpdateManyMutationInput = {
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type emailVerificationUncheckedUpdateManyInput = {
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmailVerificationNullableScalarRelationFilter = {
    is?: Prisma.emailVerificationWhereInput | null;
    isNot?: Prisma.emailVerificationWhereInput | null;
};
export type emailVerificationCountOrderByAggregateInput = {
    userId?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
};
export type emailVerificationMaxOrderByAggregateInput = {
    userId?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
};
export type emailVerificationMinOrderByAggregateInput = {
    userId?: Prisma.SortOrder;
    tokenHash?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
};
export type emailVerificationCreateNestedOneWithoutUserInput = {
    create?: Prisma.XOR<Prisma.emailVerificationCreateWithoutUserInput, Prisma.emailVerificationUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.emailVerificationCreateOrConnectWithoutUserInput;
    connect?: Prisma.emailVerificationWhereUniqueInput;
};
export type emailVerificationUncheckedCreateNestedOneWithoutUserInput = {
    create?: Prisma.XOR<Prisma.emailVerificationCreateWithoutUserInput, Prisma.emailVerificationUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.emailVerificationCreateOrConnectWithoutUserInput;
    connect?: Prisma.emailVerificationWhereUniqueInput;
};
export type emailVerificationUpdateOneWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.emailVerificationCreateWithoutUserInput, Prisma.emailVerificationUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.emailVerificationCreateOrConnectWithoutUserInput;
    upsert?: Prisma.emailVerificationUpsertWithoutUserInput;
    disconnect?: Prisma.emailVerificationWhereInput | boolean;
    delete?: Prisma.emailVerificationWhereInput | boolean;
    connect?: Prisma.emailVerificationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.emailVerificationUpdateToOneWithWhereWithoutUserInput, Prisma.emailVerificationUpdateWithoutUserInput>, Prisma.emailVerificationUncheckedUpdateWithoutUserInput>;
};
export type emailVerificationUncheckedUpdateOneWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.emailVerificationCreateWithoutUserInput, Prisma.emailVerificationUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.emailVerificationCreateOrConnectWithoutUserInput;
    upsert?: Prisma.emailVerificationUpsertWithoutUserInput;
    disconnect?: Prisma.emailVerificationWhereInput | boolean;
    delete?: Prisma.emailVerificationWhereInput | boolean;
    connect?: Prisma.emailVerificationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.emailVerificationUpdateToOneWithWhereWithoutUserInput, Prisma.emailVerificationUpdateWithoutUserInput>, Prisma.emailVerificationUncheckedUpdateWithoutUserInput>;
};
export type emailVerificationCreateWithoutUserInput = {
    tokenHash: string;
    expiresAt: Date | string;
};
export type emailVerificationUncheckedCreateWithoutUserInput = {
    tokenHash: string;
    expiresAt: Date | string;
};
export type emailVerificationCreateOrConnectWithoutUserInput = {
    where: Prisma.emailVerificationWhereUniqueInput;
    create: Prisma.XOR<Prisma.emailVerificationCreateWithoutUserInput, Prisma.emailVerificationUncheckedCreateWithoutUserInput>;
};
export type emailVerificationUpsertWithoutUserInput = {
    update: Prisma.XOR<Prisma.emailVerificationUpdateWithoutUserInput, Prisma.emailVerificationUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.emailVerificationCreateWithoutUserInput, Prisma.emailVerificationUncheckedCreateWithoutUserInput>;
    where?: Prisma.emailVerificationWhereInput;
};
export type emailVerificationUpdateToOneWithWhereWithoutUserInput = {
    where?: Prisma.emailVerificationWhereInput;
    data: Prisma.XOR<Prisma.emailVerificationUpdateWithoutUserInput, Prisma.emailVerificationUncheckedUpdateWithoutUserInput>;
};
export type emailVerificationUpdateWithoutUserInput = {
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type emailVerificationUncheckedUpdateWithoutUserInput = {
    tokenHash?: Prisma.StringFieldUpdateOperationsInput | string;
    expiresAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type emailVerificationSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    userId?: boolean;
    tokenHash?: boolean;
    expiresAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["emailVerification"]>;
export type emailVerificationSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    userId?: boolean;
    tokenHash?: boolean;
    expiresAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["emailVerification"]>;
export type emailVerificationSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    userId?: boolean;
    tokenHash?: boolean;
    expiresAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["emailVerification"]>;
export type emailVerificationSelectScalar = {
    userId?: boolean;
    tokenHash?: boolean;
    expiresAt?: boolean;
};
export type emailVerificationOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"userId" | "tokenHash" | "expiresAt", ExtArgs["result"]["emailVerification"]>;
export type emailVerificationInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type emailVerificationIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type emailVerificationIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $emailVerificationPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "emailVerification";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        userId: string;
        tokenHash: string;
        expiresAt: Date;
    }, ExtArgs["result"]["emailVerification"]>;
    composites: {};
};
export type emailVerificationGetPayload<S extends boolean | null | undefined | emailVerificationDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$emailVerificationPayload, S>;
export type emailVerificationCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<emailVerificationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EmailVerificationCountAggregateInputType | true;
};
export interface emailVerificationDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['emailVerification'];
        meta: {
            name: 'emailVerification';
        };
    };
    /**
     * Find zero or one EmailVerification that matches the filter.
     * @param {emailVerificationFindUniqueArgs} args - Arguments to find a EmailVerification
     * @example
     * // Get one EmailVerification
     * const emailVerification = await prisma.emailVerification.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends emailVerificationFindUniqueArgs>(args: Prisma.SelectSubset<T, emailVerificationFindUniqueArgs<ExtArgs>>): Prisma.Prisma__emailVerificationClient<runtime.Types.Result.GetResult<Prisma.$emailVerificationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one EmailVerification that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {emailVerificationFindUniqueOrThrowArgs} args - Arguments to find a EmailVerification
     * @example
     * // Get one EmailVerification
     * const emailVerification = await prisma.emailVerification.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends emailVerificationFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, emailVerificationFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__emailVerificationClient<runtime.Types.Result.GetResult<Prisma.$emailVerificationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first EmailVerification that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {emailVerificationFindFirstArgs} args - Arguments to find a EmailVerification
     * @example
     * // Get one EmailVerification
     * const emailVerification = await prisma.emailVerification.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends emailVerificationFindFirstArgs>(args?: Prisma.SelectSubset<T, emailVerificationFindFirstArgs<ExtArgs>>): Prisma.Prisma__emailVerificationClient<runtime.Types.Result.GetResult<Prisma.$emailVerificationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first EmailVerification that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {emailVerificationFindFirstOrThrowArgs} args - Arguments to find a EmailVerification
     * @example
     * // Get one EmailVerification
     * const emailVerification = await prisma.emailVerification.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends emailVerificationFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, emailVerificationFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__emailVerificationClient<runtime.Types.Result.GetResult<Prisma.$emailVerificationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more EmailVerifications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {emailVerificationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all EmailVerifications
     * const emailVerifications = await prisma.emailVerification.findMany()
     *
     * // Get first 10 EmailVerifications
     * const emailVerifications = await prisma.emailVerification.findMany({ take: 10 })
     *
     * // Only select the `userId`
     * const emailVerificationWithUserIdOnly = await prisma.emailVerification.findMany({ select: { userId: true } })
     *
     */
    findMany<T extends emailVerificationFindManyArgs>(args?: Prisma.SelectSubset<T, emailVerificationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$emailVerificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a EmailVerification.
     * @param {emailVerificationCreateArgs} args - Arguments to create a EmailVerification.
     * @example
     * // Create one EmailVerification
     * const EmailVerification = await prisma.emailVerification.create({
     *   data: {
     *     // ... data to create a EmailVerification
     *   }
     * })
     *
     */
    create<T extends emailVerificationCreateArgs>(args: Prisma.SelectSubset<T, emailVerificationCreateArgs<ExtArgs>>): Prisma.Prisma__emailVerificationClient<runtime.Types.Result.GetResult<Prisma.$emailVerificationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many EmailVerifications.
     * @param {emailVerificationCreateManyArgs} args - Arguments to create many EmailVerifications.
     * @example
     * // Create many EmailVerifications
     * const emailVerification = await prisma.emailVerification.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends emailVerificationCreateManyArgs>(args?: Prisma.SelectSubset<T, emailVerificationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many EmailVerifications and returns the data saved in the database.
     * @param {emailVerificationCreateManyAndReturnArgs} args - Arguments to create many EmailVerifications.
     * @example
     * // Create many EmailVerifications
     * const emailVerification = await prisma.emailVerification.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many EmailVerifications and only return the `userId`
     * const emailVerificationWithUserIdOnly = await prisma.emailVerification.createManyAndReturn({
     *   select: { userId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends emailVerificationCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, emailVerificationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$emailVerificationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a EmailVerification.
     * @param {emailVerificationDeleteArgs} args - Arguments to delete one EmailVerification.
     * @example
     * // Delete one EmailVerification
     * const EmailVerification = await prisma.emailVerification.delete({
     *   where: {
     *     // ... filter to delete one EmailVerification
     *   }
     * })
     *
     */
    delete<T extends emailVerificationDeleteArgs>(args: Prisma.SelectSubset<T, emailVerificationDeleteArgs<ExtArgs>>): Prisma.Prisma__emailVerificationClient<runtime.Types.Result.GetResult<Prisma.$emailVerificationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one EmailVerification.
     * @param {emailVerificationUpdateArgs} args - Arguments to update one EmailVerification.
     * @example
     * // Update one EmailVerification
     * const emailVerification = await prisma.emailVerification.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends emailVerificationUpdateArgs>(args: Prisma.SelectSubset<T, emailVerificationUpdateArgs<ExtArgs>>): Prisma.Prisma__emailVerificationClient<runtime.Types.Result.GetResult<Prisma.$emailVerificationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more EmailVerifications.
     * @param {emailVerificationDeleteManyArgs} args - Arguments to filter EmailVerifications to delete.
     * @example
     * // Delete a few EmailVerifications
     * const { count } = await prisma.emailVerification.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends emailVerificationDeleteManyArgs>(args?: Prisma.SelectSubset<T, emailVerificationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more EmailVerifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {emailVerificationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many EmailVerifications
     * const emailVerification = await prisma.emailVerification.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends emailVerificationUpdateManyArgs>(args: Prisma.SelectSubset<T, emailVerificationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more EmailVerifications and returns the data updated in the database.
     * @param {emailVerificationUpdateManyAndReturnArgs} args - Arguments to update many EmailVerifications.
     * @example
     * // Update many EmailVerifications
     * const emailVerification = await prisma.emailVerification.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more EmailVerifications and only return the `userId`
     * const emailVerificationWithUserIdOnly = await prisma.emailVerification.updateManyAndReturn({
     *   select: { userId: true },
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
    updateManyAndReturn<T extends emailVerificationUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, emailVerificationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$emailVerificationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one EmailVerification.
     * @param {emailVerificationUpsertArgs} args - Arguments to update or create a EmailVerification.
     * @example
     * // Update or create a EmailVerification
     * const emailVerification = await prisma.emailVerification.upsert({
     *   create: {
     *     // ... data to create a EmailVerification
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the EmailVerification we want to update
     *   }
     * })
     */
    upsert<T extends emailVerificationUpsertArgs>(args: Prisma.SelectSubset<T, emailVerificationUpsertArgs<ExtArgs>>): Prisma.Prisma__emailVerificationClient<runtime.Types.Result.GetResult<Prisma.$emailVerificationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of EmailVerifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {emailVerificationCountArgs} args - Arguments to filter EmailVerifications to count.
     * @example
     * // Count the number of EmailVerifications
     * const count = await prisma.emailVerification.count({
     *   where: {
     *     // ... the filter for the EmailVerifications we want to count
     *   }
     * })
    **/
    count<T extends emailVerificationCountArgs>(args?: Prisma.Subset<T, emailVerificationCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EmailVerificationCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a EmailVerification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmailVerificationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends EmailVerificationAggregateArgs>(args: Prisma.Subset<T, EmailVerificationAggregateArgs>): Prisma.PrismaPromise<GetEmailVerificationAggregateType<T>>;
    /**
     * Group by EmailVerification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {emailVerificationGroupByArgs} args - Group by arguments.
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
    groupBy<T extends emailVerificationGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: emailVerificationGroupByArgs['orderBy'];
    } : {
        orderBy?: emailVerificationGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, emailVerificationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmailVerificationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the emailVerification model
     */
    readonly fields: emailVerificationFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for emailVerification.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__emailVerificationClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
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
 * Fields of the emailVerification model
 */
export interface emailVerificationFieldRefs {
    readonly userId: Prisma.FieldRef<"emailVerification", 'String'>;
    readonly tokenHash: Prisma.FieldRef<"emailVerification", 'String'>;
    readonly expiresAt: Prisma.FieldRef<"emailVerification", 'DateTime'>;
}
/**
 * emailVerification findUnique
 */
export type emailVerificationFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which emailVerification to fetch.
     */
    where: Prisma.emailVerificationWhereUniqueInput;
};
/**
 * emailVerification findUniqueOrThrow
 */
export type emailVerificationFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which emailVerification to fetch.
     */
    where: Prisma.emailVerificationWhereUniqueInput;
};
/**
 * emailVerification findFirst
 */
export type emailVerificationFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which emailVerification to fetch.
     */
    where?: Prisma.emailVerificationWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of emailVerifications to fetch.
     */
    orderBy?: Prisma.emailVerificationOrderByWithRelationInput | Prisma.emailVerificationOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for emailVerifications.
     */
    cursor?: Prisma.emailVerificationWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` emailVerifications from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` emailVerifications.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of emailVerifications.
     */
    distinct?: Prisma.EmailVerificationScalarFieldEnum | Prisma.EmailVerificationScalarFieldEnum[];
};
/**
 * emailVerification findFirstOrThrow
 */
export type emailVerificationFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which emailVerification to fetch.
     */
    where?: Prisma.emailVerificationWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of emailVerifications to fetch.
     */
    orderBy?: Prisma.emailVerificationOrderByWithRelationInput | Prisma.emailVerificationOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for emailVerifications.
     */
    cursor?: Prisma.emailVerificationWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` emailVerifications from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` emailVerifications.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of emailVerifications.
     */
    distinct?: Prisma.EmailVerificationScalarFieldEnum | Prisma.EmailVerificationScalarFieldEnum[];
};
/**
 * emailVerification findMany
 */
export type emailVerificationFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which emailVerifications to fetch.
     */
    where?: Prisma.emailVerificationWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of emailVerifications to fetch.
     */
    orderBy?: Prisma.emailVerificationOrderByWithRelationInput | Prisma.emailVerificationOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing emailVerifications.
     */
    cursor?: Prisma.emailVerificationWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` emailVerifications from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` emailVerifications.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of emailVerifications.
     */
    distinct?: Prisma.EmailVerificationScalarFieldEnum | Prisma.EmailVerificationScalarFieldEnum[];
};
/**
 * emailVerification create
 */
export type emailVerificationCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a emailVerification.
     */
    data: Prisma.XOR<Prisma.emailVerificationCreateInput, Prisma.emailVerificationUncheckedCreateInput>;
};
/**
 * emailVerification createMany
 */
export type emailVerificationCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many emailVerifications.
     */
    data: Prisma.emailVerificationCreateManyInput | Prisma.emailVerificationCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * emailVerification createManyAndReturn
 */
export type emailVerificationCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the emailVerification
     */
    select?: Prisma.emailVerificationSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the emailVerification
     */
    omit?: Prisma.emailVerificationOmit<ExtArgs> | null;
    /**
     * The data used to create many emailVerifications.
     */
    data: Prisma.emailVerificationCreateManyInput | Prisma.emailVerificationCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.emailVerificationIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * emailVerification update
 */
export type emailVerificationUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a emailVerification.
     */
    data: Prisma.XOR<Prisma.emailVerificationUpdateInput, Prisma.emailVerificationUncheckedUpdateInput>;
    /**
     * Choose, which emailVerification to update.
     */
    where: Prisma.emailVerificationWhereUniqueInput;
};
/**
 * emailVerification updateMany
 */
export type emailVerificationUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update emailVerifications.
     */
    data: Prisma.XOR<Prisma.emailVerificationUpdateManyMutationInput, Prisma.emailVerificationUncheckedUpdateManyInput>;
    /**
     * Filter which emailVerifications to update
     */
    where?: Prisma.emailVerificationWhereInput;
    /**
     * Limit how many emailVerifications to update.
     */
    limit?: number;
};
/**
 * emailVerification updateManyAndReturn
 */
export type emailVerificationUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the emailVerification
     */
    select?: Prisma.emailVerificationSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the emailVerification
     */
    omit?: Prisma.emailVerificationOmit<ExtArgs> | null;
    /**
     * The data used to update emailVerifications.
     */
    data: Prisma.XOR<Prisma.emailVerificationUpdateManyMutationInput, Prisma.emailVerificationUncheckedUpdateManyInput>;
    /**
     * Filter which emailVerifications to update
     */
    where?: Prisma.emailVerificationWhereInput;
    /**
     * Limit how many emailVerifications to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.emailVerificationIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * emailVerification upsert
 */
export type emailVerificationUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the emailVerification to update in case it exists.
     */
    where: Prisma.emailVerificationWhereUniqueInput;
    /**
     * In case the emailVerification found by the `where` argument doesn't exist, create a new emailVerification with this data.
     */
    create: Prisma.XOR<Prisma.emailVerificationCreateInput, Prisma.emailVerificationUncheckedCreateInput>;
    /**
     * In case the emailVerification was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.emailVerificationUpdateInput, Prisma.emailVerificationUncheckedUpdateInput>;
};
/**
 * emailVerification delete
 */
export type emailVerificationDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which emailVerification to delete.
     */
    where: Prisma.emailVerificationWhereUniqueInput;
};
/**
 * emailVerification deleteMany
 */
export type emailVerificationDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which emailVerifications to delete
     */
    where?: Prisma.emailVerificationWhereInput;
    /**
     * Limit how many emailVerifications to delete.
     */
    limit?: number;
};
/**
 * emailVerification without action
 */
export type emailVerificationDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=emailVerification.d.ts.map