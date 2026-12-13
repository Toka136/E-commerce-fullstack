import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model BookRate
 *
 */
export type BookRateModel = runtime.Types.Result.DefaultSelection<Prisma.$BookRatePayload>;
export type AggregateBookRate = {
    _count: BookRateCountAggregateOutputType | null;
    _avg: BookRateAvgAggregateOutputType | null;
    _sum: BookRateSumAggregateOutputType | null;
    _min: BookRateMinAggregateOutputType | null;
    _max: BookRateMaxAggregateOutputType | null;
};
export type BookRateAvgAggregateOutputType = {
    average: number | null;
    count: number | null;
};
export type BookRateSumAggregateOutputType = {
    average: number | null;
    count: number | null;
};
export type BookRateMinAggregateOutputType = {
    id: string | null;
    average: number | null;
    count: number | null;
    bookId: string | null;
};
export type BookRateMaxAggregateOutputType = {
    id: string | null;
    average: number | null;
    count: number | null;
    bookId: string | null;
};
export type BookRateCountAggregateOutputType = {
    id: number;
    average: number;
    count: number;
    bookId: number;
    _all: number;
};
export type BookRateAvgAggregateInputType = {
    average?: true;
    count?: true;
};
export type BookRateSumAggregateInputType = {
    average?: true;
    count?: true;
};
export type BookRateMinAggregateInputType = {
    id?: true;
    average?: true;
    count?: true;
    bookId?: true;
};
export type BookRateMaxAggregateInputType = {
    id?: true;
    average?: true;
    count?: true;
    bookId?: true;
};
export type BookRateCountAggregateInputType = {
    id?: true;
    average?: true;
    count?: true;
    bookId?: true;
    _all?: true;
};
export type BookRateAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which BookRate to aggregate.
     */
    where?: Prisma.BookRateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of BookRates to fetch.
     */
    orderBy?: Prisma.BookRateOrderByWithRelationInput | Prisma.BookRateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.BookRateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` BookRates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` BookRates.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned BookRates
    **/
    _count?: true | BookRateCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: BookRateAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: BookRateSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: BookRateMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: BookRateMaxAggregateInputType;
};
export type GetBookRateAggregateType<T extends BookRateAggregateArgs> = {
    [P in keyof T & keyof AggregateBookRate]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBookRate[P]> : Prisma.GetScalarType<T[P], AggregateBookRate[P]>;
};
export type BookRateGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookRateWhereInput;
    orderBy?: Prisma.BookRateOrderByWithAggregationInput | Prisma.BookRateOrderByWithAggregationInput[];
    by: Prisma.BookRateScalarFieldEnum[] | Prisma.BookRateScalarFieldEnum;
    having?: Prisma.BookRateScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BookRateCountAggregateInputType | true;
    _avg?: BookRateAvgAggregateInputType;
    _sum?: BookRateSumAggregateInputType;
    _min?: BookRateMinAggregateInputType;
    _max?: BookRateMaxAggregateInputType;
};
export type BookRateGroupByOutputType = {
    id: string;
    average: number;
    count: number;
    bookId: string;
    _count: BookRateCountAggregateOutputType | null;
    _avg: BookRateAvgAggregateOutputType | null;
    _sum: BookRateSumAggregateOutputType | null;
    _min: BookRateMinAggregateOutputType | null;
    _max: BookRateMaxAggregateOutputType | null;
};
export type GetBookRateGroupByPayload<T extends BookRateGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BookRateGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BookRateGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BookRateGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BookRateGroupByOutputType[P]>;
}>>;
export type BookRateWhereInput = {
    AND?: Prisma.BookRateWhereInput | Prisma.BookRateWhereInput[];
    OR?: Prisma.BookRateWhereInput[];
    NOT?: Prisma.BookRateWhereInput | Prisma.BookRateWhereInput[];
    id?: Prisma.StringFilter<"BookRate"> | string;
    average?: Prisma.FloatFilter<"BookRate"> | number;
    count?: Prisma.IntFilter<"BookRate"> | number;
    bookId?: Prisma.StringFilter<"BookRate"> | string;
    book?: Prisma.XOR<Prisma.BookScalarRelationFilter, Prisma.BookWhereInput>;
};
export type BookRateOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    average?: Prisma.SortOrder;
    count?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    book?: Prisma.BookOrderByWithRelationInput;
};
export type BookRateWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    bookId?: string;
    AND?: Prisma.BookRateWhereInput | Prisma.BookRateWhereInput[];
    OR?: Prisma.BookRateWhereInput[];
    NOT?: Prisma.BookRateWhereInput | Prisma.BookRateWhereInput[];
    average?: Prisma.FloatFilter<"BookRate"> | number;
    count?: Prisma.IntFilter<"BookRate"> | number;
    book?: Prisma.XOR<Prisma.BookScalarRelationFilter, Prisma.BookWhereInput>;
}, "id" | "bookId">;
export type BookRateOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    average?: Prisma.SortOrder;
    count?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
    _count?: Prisma.BookRateCountOrderByAggregateInput;
    _avg?: Prisma.BookRateAvgOrderByAggregateInput;
    _max?: Prisma.BookRateMaxOrderByAggregateInput;
    _min?: Prisma.BookRateMinOrderByAggregateInput;
    _sum?: Prisma.BookRateSumOrderByAggregateInput;
};
export type BookRateScalarWhereWithAggregatesInput = {
    AND?: Prisma.BookRateScalarWhereWithAggregatesInput | Prisma.BookRateScalarWhereWithAggregatesInput[];
    OR?: Prisma.BookRateScalarWhereWithAggregatesInput[];
    NOT?: Prisma.BookRateScalarWhereWithAggregatesInput | Prisma.BookRateScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"BookRate"> | string;
    average?: Prisma.FloatWithAggregatesFilter<"BookRate"> | number;
    count?: Prisma.IntWithAggregatesFilter<"BookRate"> | number;
    bookId?: Prisma.StringWithAggregatesFilter<"BookRate"> | string;
};
export type BookRateCreateInput = {
    id?: string;
    average?: number;
    count?: number;
    book: Prisma.BookCreateNestedOneWithoutRateInput;
};
export type BookRateUncheckedCreateInput = {
    id?: string;
    average?: number;
    count?: number;
    bookId: string;
};
export type BookRateUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    average?: Prisma.FloatFieldUpdateOperationsInput | number;
    count?: Prisma.IntFieldUpdateOperationsInput | number;
    book?: Prisma.BookUpdateOneRequiredWithoutRateNestedInput;
};
export type BookRateUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    average?: Prisma.FloatFieldUpdateOperationsInput | number;
    count?: Prisma.IntFieldUpdateOperationsInput | number;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type BookRateCreateManyInput = {
    id?: string;
    average?: number;
    count?: number;
    bookId: string;
};
export type BookRateUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    average?: Prisma.FloatFieldUpdateOperationsInput | number;
    count?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type BookRateUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    average?: Prisma.FloatFieldUpdateOperationsInput | number;
    count?: Prisma.IntFieldUpdateOperationsInput | number;
    bookId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type BookRateCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    average?: Prisma.SortOrder;
    count?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
};
export type BookRateAvgOrderByAggregateInput = {
    average?: Prisma.SortOrder;
    count?: Prisma.SortOrder;
};
export type BookRateMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    average?: Prisma.SortOrder;
    count?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
};
export type BookRateMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    average?: Prisma.SortOrder;
    count?: Prisma.SortOrder;
    bookId?: Prisma.SortOrder;
};
export type BookRateSumOrderByAggregateInput = {
    average?: Prisma.SortOrder;
    count?: Prisma.SortOrder;
};
export type BookRateNullableScalarRelationFilter = {
    is?: Prisma.BookRateWhereInput | null;
    isNot?: Prisma.BookRateWhereInput | null;
};
export type FloatFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type BookRateCreateNestedOneWithoutBookInput = {
    create?: Prisma.XOR<Prisma.BookRateCreateWithoutBookInput, Prisma.BookRateUncheckedCreateWithoutBookInput>;
    connectOrCreate?: Prisma.BookRateCreateOrConnectWithoutBookInput;
    connect?: Prisma.BookRateWhereUniqueInput;
};
export type BookRateUncheckedCreateNestedOneWithoutBookInput = {
    create?: Prisma.XOR<Prisma.BookRateCreateWithoutBookInput, Prisma.BookRateUncheckedCreateWithoutBookInput>;
    connectOrCreate?: Prisma.BookRateCreateOrConnectWithoutBookInput;
    connect?: Prisma.BookRateWhereUniqueInput;
};
export type BookRateUpdateOneWithoutBookNestedInput = {
    create?: Prisma.XOR<Prisma.BookRateCreateWithoutBookInput, Prisma.BookRateUncheckedCreateWithoutBookInput>;
    connectOrCreate?: Prisma.BookRateCreateOrConnectWithoutBookInput;
    upsert?: Prisma.BookRateUpsertWithoutBookInput;
    disconnect?: Prisma.BookRateWhereInput | boolean;
    delete?: Prisma.BookRateWhereInput | boolean;
    connect?: Prisma.BookRateWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.BookRateUpdateToOneWithWhereWithoutBookInput, Prisma.BookRateUpdateWithoutBookInput>, Prisma.BookRateUncheckedUpdateWithoutBookInput>;
};
export type BookRateUncheckedUpdateOneWithoutBookNestedInput = {
    create?: Prisma.XOR<Prisma.BookRateCreateWithoutBookInput, Prisma.BookRateUncheckedCreateWithoutBookInput>;
    connectOrCreate?: Prisma.BookRateCreateOrConnectWithoutBookInput;
    upsert?: Prisma.BookRateUpsertWithoutBookInput;
    disconnect?: Prisma.BookRateWhereInput | boolean;
    delete?: Prisma.BookRateWhereInput | boolean;
    connect?: Prisma.BookRateWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.BookRateUpdateToOneWithWhereWithoutBookInput, Prisma.BookRateUpdateWithoutBookInput>, Prisma.BookRateUncheckedUpdateWithoutBookInput>;
};
export type BookRateCreateWithoutBookInput = {
    id?: string;
    average?: number;
    count?: number;
};
export type BookRateUncheckedCreateWithoutBookInput = {
    id?: string;
    average?: number;
    count?: number;
};
export type BookRateCreateOrConnectWithoutBookInput = {
    where: Prisma.BookRateWhereUniqueInput;
    create: Prisma.XOR<Prisma.BookRateCreateWithoutBookInput, Prisma.BookRateUncheckedCreateWithoutBookInput>;
};
export type BookRateUpsertWithoutBookInput = {
    update: Prisma.XOR<Prisma.BookRateUpdateWithoutBookInput, Prisma.BookRateUncheckedUpdateWithoutBookInput>;
    create: Prisma.XOR<Prisma.BookRateCreateWithoutBookInput, Prisma.BookRateUncheckedCreateWithoutBookInput>;
    where?: Prisma.BookRateWhereInput;
};
export type BookRateUpdateToOneWithWhereWithoutBookInput = {
    where?: Prisma.BookRateWhereInput;
    data: Prisma.XOR<Prisma.BookRateUpdateWithoutBookInput, Prisma.BookRateUncheckedUpdateWithoutBookInput>;
};
export type BookRateUpdateWithoutBookInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    average?: Prisma.FloatFieldUpdateOperationsInput | number;
    count?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type BookRateUncheckedUpdateWithoutBookInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    average?: Prisma.FloatFieldUpdateOperationsInput | number;
    count?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type BookRateSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    average?: boolean;
    count?: boolean;
    bookId?: boolean;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["bookRate"]>;
export type BookRateSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    average?: boolean;
    count?: boolean;
    bookId?: boolean;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["bookRate"]>;
export type BookRateSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    average?: boolean;
    count?: boolean;
    bookId?: boolean;
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["bookRate"]>;
export type BookRateSelectScalar = {
    id?: boolean;
    average?: boolean;
    count?: boolean;
    bookId?: boolean;
};
export type BookRateOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "average" | "count" | "bookId", ExtArgs["result"]["bookRate"]>;
export type BookRateInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
};
export type BookRateIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
};
export type BookRateIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    book?: boolean | Prisma.BookDefaultArgs<ExtArgs>;
};
export type $BookRatePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "BookRate";
    objects: {
        book: Prisma.$BookPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        average: number;
        count: number;
        bookId: string;
    }, ExtArgs["result"]["bookRate"]>;
    composites: {};
};
export type BookRateGetPayload<S extends boolean | null | undefined | BookRateDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$BookRatePayload, S>;
export type BookRateCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<BookRateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BookRateCountAggregateInputType | true;
};
export interface BookRateDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['BookRate'];
        meta: {
            name: 'BookRate';
        };
    };
    /**
     * Find zero or one BookRate that matches the filter.
     * @param {BookRateFindUniqueArgs} args - Arguments to find a BookRate
     * @example
     * // Get one BookRate
     * const bookRate = await prisma.bookRate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BookRateFindUniqueArgs>(args: Prisma.SelectSubset<T, BookRateFindUniqueArgs<ExtArgs>>): Prisma.Prisma__BookRateClient<runtime.Types.Result.GetResult<Prisma.$BookRatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one BookRate that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BookRateFindUniqueOrThrowArgs} args - Arguments to find a BookRate
     * @example
     * // Get one BookRate
     * const bookRate = await prisma.bookRate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BookRateFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, BookRateFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__BookRateClient<runtime.Types.Result.GetResult<Prisma.$BookRatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first BookRate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookRateFindFirstArgs} args - Arguments to find a BookRate
     * @example
     * // Get one BookRate
     * const bookRate = await prisma.bookRate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BookRateFindFirstArgs>(args?: Prisma.SelectSubset<T, BookRateFindFirstArgs<ExtArgs>>): Prisma.Prisma__BookRateClient<runtime.Types.Result.GetResult<Prisma.$BookRatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first BookRate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookRateFindFirstOrThrowArgs} args - Arguments to find a BookRate
     * @example
     * // Get one BookRate
     * const bookRate = await prisma.bookRate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BookRateFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, BookRateFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__BookRateClient<runtime.Types.Result.GetResult<Prisma.$BookRatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more BookRates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookRateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BookRates
     * const bookRates = await prisma.bookRate.findMany()
     *
     * // Get first 10 BookRates
     * const bookRates = await prisma.bookRate.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const bookRateWithIdOnly = await prisma.bookRate.findMany({ select: { id: true } })
     *
     */
    findMany<T extends BookRateFindManyArgs>(args?: Prisma.SelectSubset<T, BookRateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookRatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a BookRate.
     * @param {BookRateCreateArgs} args - Arguments to create a BookRate.
     * @example
     * // Create one BookRate
     * const BookRate = await prisma.bookRate.create({
     *   data: {
     *     // ... data to create a BookRate
     *   }
     * })
     *
     */
    create<T extends BookRateCreateArgs>(args: Prisma.SelectSubset<T, BookRateCreateArgs<ExtArgs>>): Prisma.Prisma__BookRateClient<runtime.Types.Result.GetResult<Prisma.$BookRatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many BookRates.
     * @param {BookRateCreateManyArgs} args - Arguments to create many BookRates.
     * @example
     * // Create many BookRates
     * const bookRate = await prisma.bookRate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends BookRateCreateManyArgs>(args?: Prisma.SelectSubset<T, BookRateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many BookRates and returns the data saved in the database.
     * @param {BookRateCreateManyAndReturnArgs} args - Arguments to create many BookRates.
     * @example
     * // Create many BookRates
     * const bookRate = await prisma.bookRate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many BookRates and only return the `id`
     * const bookRateWithIdOnly = await prisma.bookRate.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends BookRateCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, BookRateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookRatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a BookRate.
     * @param {BookRateDeleteArgs} args - Arguments to delete one BookRate.
     * @example
     * // Delete one BookRate
     * const BookRate = await prisma.bookRate.delete({
     *   where: {
     *     // ... filter to delete one BookRate
     *   }
     * })
     *
     */
    delete<T extends BookRateDeleteArgs>(args: Prisma.SelectSubset<T, BookRateDeleteArgs<ExtArgs>>): Prisma.Prisma__BookRateClient<runtime.Types.Result.GetResult<Prisma.$BookRatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one BookRate.
     * @param {BookRateUpdateArgs} args - Arguments to update one BookRate.
     * @example
     * // Update one BookRate
     * const bookRate = await prisma.bookRate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends BookRateUpdateArgs>(args: Prisma.SelectSubset<T, BookRateUpdateArgs<ExtArgs>>): Prisma.Prisma__BookRateClient<runtime.Types.Result.GetResult<Prisma.$BookRatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more BookRates.
     * @param {BookRateDeleteManyArgs} args - Arguments to filter BookRates to delete.
     * @example
     * // Delete a few BookRates
     * const { count } = await prisma.bookRate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends BookRateDeleteManyArgs>(args?: Prisma.SelectSubset<T, BookRateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more BookRates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookRateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BookRates
     * const bookRate = await prisma.bookRate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends BookRateUpdateManyArgs>(args: Prisma.SelectSubset<T, BookRateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more BookRates and returns the data updated in the database.
     * @param {BookRateUpdateManyAndReturnArgs} args - Arguments to update many BookRates.
     * @example
     * // Update many BookRates
     * const bookRate = await prisma.bookRate.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more BookRates and only return the `id`
     * const bookRateWithIdOnly = await prisma.bookRate.updateManyAndReturn({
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
    updateManyAndReturn<T extends BookRateUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, BookRateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookRatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one BookRate.
     * @param {BookRateUpsertArgs} args - Arguments to update or create a BookRate.
     * @example
     * // Update or create a BookRate
     * const bookRate = await prisma.bookRate.upsert({
     *   create: {
     *     // ... data to create a BookRate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BookRate we want to update
     *   }
     * })
     */
    upsert<T extends BookRateUpsertArgs>(args: Prisma.SelectSubset<T, BookRateUpsertArgs<ExtArgs>>): Prisma.Prisma__BookRateClient<runtime.Types.Result.GetResult<Prisma.$BookRatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of BookRates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookRateCountArgs} args - Arguments to filter BookRates to count.
     * @example
     * // Count the number of BookRates
     * const count = await prisma.bookRate.count({
     *   where: {
     *     // ... the filter for the BookRates we want to count
     *   }
     * })
    **/
    count<T extends BookRateCountArgs>(args?: Prisma.Subset<T, BookRateCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BookRateCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a BookRate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookRateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends BookRateAggregateArgs>(args: Prisma.Subset<T, BookRateAggregateArgs>): Prisma.PrismaPromise<GetBookRateAggregateType<T>>;
    /**
     * Group by BookRate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookRateGroupByArgs} args - Group by arguments.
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
    groupBy<T extends BookRateGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: BookRateGroupByArgs['orderBy'];
    } : {
        orderBy?: BookRateGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, BookRateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBookRateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the BookRate model
     */
    readonly fields: BookRateFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for BookRate.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__BookRateClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    book<T extends Prisma.BookDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.BookDefaultArgs<ExtArgs>>): Prisma.Prisma__BookClient<runtime.Types.Result.GetResult<Prisma.$BookPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the BookRate model
 */
export interface BookRateFieldRefs {
    readonly id: Prisma.FieldRef<"BookRate", 'String'>;
    readonly average: Prisma.FieldRef<"BookRate", 'Float'>;
    readonly count: Prisma.FieldRef<"BookRate", 'Int'>;
    readonly bookId: Prisma.FieldRef<"BookRate", 'String'>;
}
/**
 * BookRate findUnique
 */
export type BookRateFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookRate
     */
    select?: Prisma.BookRateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the BookRate
     */
    omit?: Prisma.BookRateOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BookRateInclude<ExtArgs> | null;
    /**
     * Filter, which BookRate to fetch.
     */
    where: Prisma.BookRateWhereUniqueInput;
};
/**
 * BookRate findUniqueOrThrow
 */
export type BookRateFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookRate
     */
    select?: Prisma.BookRateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the BookRate
     */
    omit?: Prisma.BookRateOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BookRateInclude<ExtArgs> | null;
    /**
     * Filter, which BookRate to fetch.
     */
    where: Prisma.BookRateWhereUniqueInput;
};
/**
 * BookRate findFirst
 */
export type BookRateFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookRate
     */
    select?: Prisma.BookRateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the BookRate
     */
    omit?: Prisma.BookRateOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BookRateInclude<ExtArgs> | null;
    /**
     * Filter, which BookRate to fetch.
     */
    where?: Prisma.BookRateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of BookRates to fetch.
     */
    orderBy?: Prisma.BookRateOrderByWithRelationInput | Prisma.BookRateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for BookRates.
     */
    cursor?: Prisma.BookRateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` BookRates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` BookRates.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of BookRates.
     */
    distinct?: Prisma.BookRateScalarFieldEnum | Prisma.BookRateScalarFieldEnum[];
};
/**
 * BookRate findFirstOrThrow
 */
export type BookRateFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookRate
     */
    select?: Prisma.BookRateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the BookRate
     */
    omit?: Prisma.BookRateOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BookRateInclude<ExtArgs> | null;
    /**
     * Filter, which BookRate to fetch.
     */
    where?: Prisma.BookRateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of BookRates to fetch.
     */
    orderBy?: Prisma.BookRateOrderByWithRelationInput | Prisma.BookRateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for BookRates.
     */
    cursor?: Prisma.BookRateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` BookRates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` BookRates.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of BookRates.
     */
    distinct?: Prisma.BookRateScalarFieldEnum | Prisma.BookRateScalarFieldEnum[];
};
/**
 * BookRate findMany
 */
export type BookRateFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookRate
     */
    select?: Prisma.BookRateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the BookRate
     */
    omit?: Prisma.BookRateOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BookRateInclude<ExtArgs> | null;
    /**
     * Filter, which BookRates to fetch.
     */
    where?: Prisma.BookRateWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of BookRates to fetch.
     */
    orderBy?: Prisma.BookRateOrderByWithRelationInput | Prisma.BookRateOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing BookRates.
     */
    cursor?: Prisma.BookRateWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` BookRates from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` BookRates.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of BookRates.
     */
    distinct?: Prisma.BookRateScalarFieldEnum | Prisma.BookRateScalarFieldEnum[];
};
/**
 * BookRate create
 */
export type BookRateCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookRate
     */
    select?: Prisma.BookRateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the BookRate
     */
    omit?: Prisma.BookRateOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BookRateInclude<ExtArgs> | null;
    /**
     * The data needed to create a BookRate.
     */
    data: Prisma.XOR<Prisma.BookRateCreateInput, Prisma.BookRateUncheckedCreateInput>;
};
/**
 * BookRate createMany
 */
export type BookRateCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many BookRates.
     */
    data: Prisma.BookRateCreateManyInput | Prisma.BookRateCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * BookRate createManyAndReturn
 */
export type BookRateCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookRate
     */
    select?: Prisma.BookRateSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the BookRate
     */
    omit?: Prisma.BookRateOmit<ExtArgs> | null;
    /**
     * The data used to create many BookRates.
     */
    data: Prisma.BookRateCreateManyInput | Prisma.BookRateCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BookRateIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * BookRate update
 */
export type BookRateUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookRate
     */
    select?: Prisma.BookRateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the BookRate
     */
    omit?: Prisma.BookRateOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BookRateInclude<ExtArgs> | null;
    /**
     * The data needed to update a BookRate.
     */
    data: Prisma.XOR<Prisma.BookRateUpdateInput, Prisma.BookRateUncheckedUpdateInput>;
    /**
     * Choose, which BookRate to update.
     */
    where: Prisma.BookRateWhereUniqueInput;
};
/**
 * BookRate updateMany
 */
export type BookRateUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update BookRates.
     */
    data: Prisma.XOR<Prisma.BookRateUpdateManyMutationInput, Prisma.BookRateUncheckedUpdateManyInput>;
    /**
     * Filter which BookRates to update
     */
    where?: Prisma.BookRateWhereInput;
    /**
     * Limit how many BookRates to update.
     */
    limit?: number;
};
/**
 * BookRate updateManyAndReturn
 */
export type BookRateUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookRate
     */
    select?: Prisma.BookRateSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the BookRate
     */
    omit?: Prisma.BookRateOmit<ExtArgs> | null;
    /**
     * The data used to update BookRates.
     */
    data: Prisma.XOR<Prisma.BookRateUpdateManyMutationInput, Prisma.BookRateUncheckedUpdateManyInput>;
    /**
     * Filter which BookRates to update
     */
    where?: Prisma.BookRateWhereInput;
    /**
     * Limit how many BookRates to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BookRateIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * BookRate upsert
 */
export type BookRateUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookRate
     */
    select?: Prisma.BookRateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the BookRate
     */
    omit?: Prisma.BookRateOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BookRateInclude<ExtArgs> | null;
    /**
     * The filter to search for the BookRate to update in case it exists.
     */
    where: Prisma.BookRateWhereUniqueInput;
    /**
     * In case the BookRate found by the `where` argument doesn't exist, create a new BookRate with this data.
     */
    create: Prisma.XOR<Prisma.BookRateCreateInput, Prisma.BookRateUncheckedCreateInput>;
    /**
     * In case the BookRate was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.BookRateUpdateInput, Prisma.BookRateUncheckedUpdateInput>;
};
/**
 * BookRate delete
 */
export type BookRateDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookRate
     */
    select?: Prisma.BookRateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the BookRate
     */
    omit?: Prisma.BookRateOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BookRateInclude<ExtArgs> | null;
    /**
     * Filter which BookRate to delete.
     */
    where: Prisma.BookRateWhereUniqueInput;
};
/**
 * BookRate deleteMany
 */
export type BookRateDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which BookRates to delete
     */
    where?: Prisma.BookRateWhereInput;
    /**
     * Limit how many BookRates to delete.
     */
    limit?: number;
};
/**
 * BookRate without action
 */
export type BookRateDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookRate
     */
    select?: Prisma.BookRateSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the BookRate
     */
    omit?: Prisma.BookRateOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BookRateInclude<ExtArgs> | null;
};
//# sourceMappingURL=BookRate.d.ts.map