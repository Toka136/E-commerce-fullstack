import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace";
/**
 * Model wishList
 *
 */
export type wishListModel = runtime.Types.Result.DefaultSelection<Prisma.$wishListPayload>;
export type AggregateWishList = {
    _count: WishListCountAggregateOutputType | null;
    _min: WishListMinAggregateOutputType | null;
    _max: WishListMaxAggregateOutputType | null;
};
export type WishListMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
};
export type WishListMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
};
export type WishListCountAggregateOutputType = {
    id: number;
    userId: number;
    _all: number;
};
export type WishListMinAggregateInputType = {
    id?: true;
    userId?: true;
};
export type WishListMaxAggregateInputType = {
    id?: true;
    userId?: true;
};
export type WishListCountAggregateInputType = {
    id?: true;
    userId?: true;
    _all?: true;
};
export type WishListAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which wishList to aggregate.
     */
    where?: Prisma.wishListWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of wishLists to fetch.
     */
    orderBy?: Prisma.wishListOrderByWithRelationInput | Prisma.wishListOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.wishListWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` wishLists from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` wishLists.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned wishLists
    **/
    _count?: true | WishListCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: WishListMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: WishListMaxAggregateInputType;
};
export type GetWishListAggregateType<T extends WishListAggregateArgs> = {
    [P in keyof T & keyof AggregateWishList]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateWishList[P]> : Prisma.GetScalarType<T[P], AggregateWishList[P]>;
};
export type wishListGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.wishListWhereInput;
    orderBy?: Prisma.wishListOrderByWithAggregationInput | Prisma.wishListOrderByWithAggregationInput[];
    by: Prisma.WishListScalarFieldEnum[] | Prisma.WishListScalarFieldEnum;
    having?: Prisma.wishListScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: WishListCountAggregateInputType | true;
    _min?: WishListMinAggregateInputType;
    _max?: WishListMaxAggregateInputType;
};
export type WishListGroupByOutputType = {
    id: string;
    userId: string;
    _count: WishListCountAggregateOutputType | null;
    _min: WishListMinAggregateOutputType | null;
    _max: WishListMaxAggregateOutputType | null;
};
export type GetWishListGroupByPayload<T extends wishListGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<WishListGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof WishListGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], WishListGroupByOutputType[P]> : Prisma.GetScalarType<T[P], WishListGroupByOutputType[P]>;
}>>;
export type wishListWhereInput = {
    AND?: Prisma.wishListWhereInput | Prisma.wishListWhereInput[];
    OR?: Prisma.wishListWhereInput[];
    NOT?: Prisma.wishListWhereInput | Prisma.wishListWhereInput[];
    id?: Prisma.StringFilter<"wishList"> | string;
    userId?: Prisma.StringFilter<"wishList"> | string;
    items?: Prisma.BookListRelationFilter;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type wishListOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    items?: Prisma.BookOrderByRelationAggregateInput;
    user?: Prisma.UserOrderByWithRelationInput;
};
export type wishListWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    userId?: string;
    AND?: Prisma.wishListWhereInput | Prisma.wishListWhereInput[];
    OR?: Prisma.wishListWhereInput[];
    NOT?: Prisma.wishListWhereInput | Prisma.wishListWhereInput[];
    items?: Prisma.BookListRelationFilter;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id" | "userId">;
export type wishListOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    _count?: Prisma.wishListCountOrderByAggregateInput;
    _max?: Prisma.wishListMaxOrderByAggregateInput;
    _min?: Prisma.wishListMinOrderByAggregateInput;
};
export type wishListScalarWhereWithAggregatesInput = {
    AND?: Prisma.wishListScalarWhereWithAggregatesInput | Prisma.wishListScalarWhereWithAggregatesInput[];
    OR?: Prisma.wishListScalarWhereWithAggregatesInput[];
    NOT?: Prisma.wishListScalarWhereWithAggregatesInput | Prisma.wishListScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"wishList"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"wishList"> | string;
};
export type wishListCreateInput = {
    id?: string;
    items?: Prisma.BookCreateNestedManyWithoutWishListInput;
    user: Prisma.UserCreateNestedOneWithoutWishListInput;
};
export type wishListUncheckedCreateInput = {
    id?: string;
    userId: string;
    items?: Prisma.BookUncheckedCreateNestedManyWithoutWishListInput;
};
export type wishListUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    items?: Prisma.BookUpdateManyWithoutWishListNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutWishListNestedInput;
};
export type wishListUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    items?: Prisma.BookUncheckedUpdateManyWithoutWishListNestedInput;
};
export type wishListCreateManyInput = {
    id?: string;
    userId: string;
};
export type wishListUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type wishListUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type WishListNullableScalarRelationFilter = {
    is?: Prisma.wishListWhereInput | null;
    isNot?: Prisma.wishListWhereInput | null;
};
export type WishListListRelationFilter = {
    every?: Prisma.wishListWhereInput;
    some?: Prisma.wishListWhereInput;
    none?: Prisma.wishListWhereInput;
};
export type wishListOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type wishListCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type wishListMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type wishListMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type wishListCreateNestedOneWithoutUserInput = {
    create?: Prisma.XOR<Prisma.wishListCreateWithoutUserInput, Prisma.wishListUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.wishListCreateOrConnectWithoutUserInput;
    connect?: Prisma.wishListWhereUniqueInput;
};
export type wishListUncheckedCreateNestedOneWithoutUserInput = {
    create?: Prisma.XOR<Prisma.wishListCreateWithoutUserInput, Prisma.wishListUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.wishListCreateOrConnectWithoutUserInput;
    connect?: Prisma.wishListWhereUniqueInput;
};
export type wishListUpdateOneWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.wishListCreateWithoutUserInput, Prisma.wishListUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.wishListCreateOrConnectWithoutUserInput;
    upsert?: Prisma.wishListUpsertWithoutUserInput;
    disconnect?: Prisma.wishListWhereInput | boolean;
    delete?: Prisma.wishListWhereInput | boolean;
    connect?: Prisma.wishListWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.wishListUpdateToOneWithWhereWithoutUserInput, Prisma.wishListUpdateWithoutUserInput>, Prisma.wishListUncheckedUpdateWithoutUserInput>;
};
export type wishListUncheckedUpdateOneWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.wishListCreateWithoutUserInput, Prisma.wishListUncheckedCreateWithoutUserInput>;
    connectOrCreate?: Prisma.wishListCreateOrConnectWithoutUserInput;
    upsert?: Prisma.wishListUpsertWithoutUserInput;
    disconnect?: Prisma.wishListWhereInput | boolean;
    delete?: Prisma.wishListWhereInput | boolean;
    connect?: Prisma.wishListWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.wishListUpdateToOneWithWhereWithoutUserInput, Prisma.wishListUpdateWithoutUserInput>, Prisma.wishListUncheckedUpdateWithoutUserInput>;
};
export type wishListCreateNestedManyWithoutItemsInput = {
    create?: Prisma.XOR<Prisma.wishListCreateWithoutItemsInput, Prisma.wishListUncheckedCreateWithoutItemsInput> | Prisma.wishListCreateWithoutItemsInput[] | Prisma.wishListUncheckedCreateWithoutItemsInput[];
    connectOrCreate?: Prisma.wishListCreateOrConnectWithoutItemsInput | Prisma.wishListCreateOrConnectWithoutItemsInput[];
    connect?: Prisma.wishListWhereUniqueInput | Prisma.wishListWhereUniqueInput[];
};
export type wishListUncheckedCreateNestedManyWithoutItemsInput = {
    create?: Prisma.XOR<Prisma.wishListCreateWithoutItemsInput, Prisma.wishListUncheckedCreateWithoutItemsInput> | Prisma.wishListCreateWithoutItemsInput[] | Prisma.wishListUncheckedCreateWithoutItemsInput[];
    connectOrCreate?: Prisma.wishListCreateOrConnectWithoutItemsInput | Prisma.wishListCreateOrConnectWithoutItemsInput[];
    connect?: Prisma.wishListWhereUniqueInput | Prisma.wishListWhereUniqueInput[];
};
export type wishListUpdateManyWithoutItemsNestedInput = {
    create?: Prisma.XOR<Prisma.wishListCreateWithoutItemsInput, Prisma.wishListUncheckedCreateWithoutItemsInput> | Prisma.wishListCreateWithoutItemsInput[] | Prisma.wishListUncheckedCreateWithoutItemsInput[];
    connectOrCreate?: Prisma.wishListCreateOrConnectWithoutItemsInput | Prisma.wishListCreateOrConnectWithoutItemsInput[];
    upsert?: Prisma.wishListUpsertWithWhereUniqueWithoutItemsInput | Prisma.wishListUpsertWithWhereUniqueWithoutItemsInput[];
    set?: Prisma.wishListWhereUniqueInput | Prisma.wishListWhereUniqueInput[];
    disconnect?: Prisma.wishListWhereUniqueInput | Prisma.wishListWhereUniqueInput[];
    delete?: Prisma.wishListWhereUniqueInput | Prisma.wishListWhereUniqueInput[];
    connect?: Prisma.wishListWhereUniqueInput | Prisma.wishListWhereUniqueInput[];
    update?: Prisma.wishListUpdateWithWhereUniqueWithoutItemsInput | Prisma.wishListUpdateWithWhereUniqueWithoutItemsInput[];
    updateMany?: Prisma.wishListUpdateManyWithWhereWithoutItemsInput | Prisma.wishListUpdateManyWithWhereWithoutItemsInput[];
    deleteMany?: Prisma.wishListScalarWhereInput | Prisma.wishListScalarWhereInput[];
};
export type wishListUncheckedUpdateManyWithoutItemsNestedInput = {
    create?: Prisma.XOR<Prisma.wishListCreateWithoutItemsInput, Prisma.wishListUncheckedCreateWithoutItemsInput> | Prisma.wishListCreateWithoutItemsInput[] | Prisma.wishListUncheckedCreateWithoutItemsInput[];
    connectOrCreate?: Prisma.wishListCreateOrConnectWithoutItemsInput | Prisma.wishListCreateOrConnectWithoutItemsInput[];
    upsert?: Prisma.wishListUpsertWithWhereUniqueWithoutItemsInput | Prisma.wishListUpsertWithWhereUniqueWithoutItemsInput[];
    set?: Prisma.wishListWhereUniqueInput | Prisma.wishListWhereUniqueInput[];
    disconnect?: Prisma.wishListWhereUniqueInput | Prisma.wishListWhereUniqueInput[];
    delete?: Prisma.wishListWhereUniqueInput | Prisma.wishListWhereUniqueInput[];
    connect?: Prisma.wishListWhereUniqueInput | Prisma.wishListWhereUniqueInput[];
    update?: Prisma.wishListUpdateWithWhereUniqueWithoutItemsInput | Prisma.wishListUpdateWithWhereUniqueWithoutItemsInput[];
    updateMany?: Prisma.wishListUpdateManyWithWhereWithoutItemsInput | Prisma.wishListUpdateManyWithWhereWithoutItemsInput[];
    deleteMany?: Prisma.wishListScalarWhereInput | Prisma.wishListScalarWhereInput[];
};
export type wishListCreateWithoutUserInput = {
    id?: string;
    items?: Prisma.BookCreateNestedManyWithoutWishListInput;
};
export type wishListUncheckedCreateWithoutUserInput = {
    id?: string;
    items?: Prisma.BookUncheckedCreateNestedManyWithoutWishListInput;
};
export type wishListCreateOrConnectWithoutUserInput = {
    where: Prisma.wishListWhereUniqueInput;
    create: Prisma.XOR<Prisma.wishListCreateWithoutUserInput, Prisma.wishListUncheckedCreateWithoutUserInput>;
};
export type wishListUpsertWithoutUserInput = {
    update: Prisma.XOR<Prisma.wishListUpdateWithoutUserInput, Prisma.wishListUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.wishListCreateWithoutUserInput, Prisma.wishListUncheckedCreateWithoutUserInput>;
    where?: Prisma.wishListWhereInput;
};
export type wishListUpdateToOneWithWhereWithoutUserInput = {
    where?: Prisma.wishListWhereInput;
    data: Prisma.XOR<Prisma.wishListUpdateWithoutUserInput, Prisma.wishListUncheckedUpdateWithoutUserInput>;
};
export type wishListUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    items?: Prisma.BookUpdateManyWithoutWishListNestedInput;
};
export type wishListUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    items?: Prisma.BookUncheckedUpdateManyWithoutWishListNestedInput;
};
export type wishListCreateWithoutItemsInput = {
    id?: string;
    user: Prisma.UserCreateNestedOneWithoutWishListInput;
};
export type wishListUncheckedCreateWithoutItemsInput = {
    id?: string;
    userId: string;
};
export type wishListCreateOrConnectWithoutItemsInput = {
    where: Prisma.wishListWhereUniqueInput;
    create: Prisma.XOR<Prisma.wishListCreateWithoutItemsInput, Prisma.wishListUncheckedCreateWithoutItemsInput>;
};
export type wishListUpsertWithWhereUniqueWithoutItemsInput = {
    where: Prisma.wishListWhereUniqueInput;
    update: Prisma.XOR<Prisma.wishListUpdateWithoutItemsInput, Prisma.wishListUncheckedUpdateWithoutItemsInput>;
    create: Prisma.XOR<Prisma.wishListCreateWithoutItemsInput, Prisma.wishListUncheckedCreateWithoutItemsInput>;
};
export type wishListUpdateWithWhereUniqueWithoutItemsInput = {
    where: Prisma.wishListWhereUniqueInput;
    data: Prisma.XOR<Prisma.wishListUpdateWithoutItemsInput, Prisma.wishListUncheckedUpdateWithoutItemsInput>;
};
export type wishListUpdateManyWithWhereWithoutItemsInput = {
    where: Prisma.wishListScalarWhereInput;
    data: Prisma.XOR<Prisma.wishListUpdateManyMutationInput, Prisma.wishListUncheckedUpdateManyWithoutItemsInput>;
};
export type wishListScalarWhereInput = {
    AND?: Prisma.wishListScalarWhereInput | Prisma.wishListScalarWhereInput[];
    OR?: Prisma.wishListScalarWhereInput[];
    NOT?: Prisma.wishListScalarWhereInput | Prisma.wishListScalarWhereInput[];
    id?: Prisma.StringFilter<"wishList"> | string;
    userId?: Prisma.StringFilter<"wishList"> | string;
};
export type wishListUpdateWithoutItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user?: Prisma.UserUpdateOneRequiredWithoutWishListNestedInput;
};
export type wishListUncheckedUpdateWithoutItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type wishListUncheckedUpdateManyWithoutItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
};
/**
 * Count Type WishListCountOutputType
 */
export type WishListCountOutputType = {
    items: number;
};
export type WishListCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    items?: boolean | WishListCountOutputTypeCountItemsArgs;
};
/**
 * WishListCountOutputType without action
 */
export type WishListCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WishListCountOutputType
     */
    select?: Prisma.WishListCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * WishListCountOutputType without action
 */
export type WishListCountOutputTypeCountItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BookWhereInput;
};
export type wishListSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    items?: boolean | Prisma.wishList$itemsArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    _count?: boolean | Prisma.WishListCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["wishList"]>;
export type wishListSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["wishList"]>;
export type wishListSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["wishList"]>;
export type wishListSelectScalar = {
    id?: boolean;
    userId?: boolean;
};
export type wishListOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId", ExtArgs["result"]["wishList"]>;
export type wishListInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    items?: boolean | Prisma.wishList$itemsArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    _count?: boolean | Prisma.WishListCountOutputTypeDefaultArgs<ExtArgs>;
};
export type wishListIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type wishListIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $wishListPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "wishList";
    objects: {
        items: Prisma.$BookPayload<ExtArgs>[];
        user: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
    }, ExtArgs["result"]["wishList"]>;
    composites: {};
};
export type wishListGetPayload<S extends boolean | null | undefined | wishListDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$wishListPayload, S>;
export type wishListCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<wishListFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: WishListCountAggregateInputType | true;
};
export interface wishListDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['wishList'];
        meta: {
            name: 'wishList';
        };
    };
    /**
     * Find zero or one WishList that matches the filter.
     * @param {wishListFindUniqueArgs} args - Arguments to find a WishList
     * @example
     * // Get one WishList
     * const wishList = await prisma.wishList.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends wishListFindUniqueArgs>(args: Prisma.SelectSubset<T, wishListFindUniqueArgs<ExtArgs>>): Prisma.Prisma__wishListClient<runtime.Types.Result.GetResult<Prisma.$wishListPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one WishList that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {wishListFindUniqueOrThrowArgs} args - Arguments to find a WishList
     * @example
     * // Get one WishList
     * const wishList = await prisma.wishList.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends wishListFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, wishListFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__wishListClient<runtime.Types.Result.GetResult<Prisma.$wishListPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first WishList that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {wishListFindFirstArgs} args - Arguments to find a WishList
     * @example
     * // Get one WishList
     * const wishList = await prisma.wishList.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends wishListFindFirstArgs>(args?: Prisma.SelectSubset<T, wishListFindFirstArgs<ExtArgs>>): Prisma.Prisma__wishListClient<runtime.Types.Result.GetResult<Prisma.$wishListPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first WishList that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {wishListFindFirstOrThrowArgs} args - Arguments to find a WishList
     * @example
     * // Get one WishList
     * const wishList = await prisma.wishList.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends wishListFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, wishListFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__wishListClient<runtime.Types.Result.GetResult<Prisma.$wishListPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more WishLists that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {wishListFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WishLists
     * const wishLists = await prisma.wishList.findMany()
     *
     * // Get first 10 WishLists
     * const wishLists = await prisma.wishList.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const wishListWithIdOnly = await prisma.wishList.findMany({ select: { id: true } })
     *
     */
    findMany<T extends wishListFindManyArgs>(args?: Prisma.SelectSubset<T, wishListFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$wishListPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a WishList.
     * @param {wishListCreateArgs} args - Arguments to create a WishList.
     * @example
     * // Create one WishList
     * const WishList = await prisma.wishList.create({
     *   data: {
     *     // ... data to create a WishList
     *   }
     * })
     *
     */
    create<T extends wishListCreateArgs>(args: Prisma.SelectSubset<T, wishListCreateArgs<ExtArgs>>): Prisma.Prisma__wishListClient<runtime.Types.Result.GetResult<Prisma.$wishListPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many WishLists.
     * @param {wishListCreateManyArgs} args - Arguments to create many WishLists.
     * @example
     * // Create many WishLists
     * const wishList = await prisma.wishList.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends wishListCreateManyArgs>(args?: Prisma.SelectSubset<T, wishListCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many WishLists and returns the data saved in the database.
     * @param {wishListCreateManyAndReturnArgs} args - Arguments to create many WishLists.
     * @example
     * // Create many WishLists
     * const wishList = await prisma.wishList.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many WishLists and only return the `id`
     * const wishListWithIdOnly = await prisma.wishList.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends wishListCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, wishListCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$wishListPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a WishList.
     * @param {wishListDeleteArgs} args - Arguments to delete one WishList.
     * @example
     * // Delete one WishList
     * const WishList = await prisma.wishList.delete({
     *   where: {
     *     // ... filter to delete one WishList
     *   }
     * })
     *
     */
    delete<T extends wishListDeleteArgs>(args: Prisma.SelectSubset<T, wishListDeleteArgs<ExtArgs>>): Prisma.Prisma__wishListClient<runtime.Types.Result.GetResult<Prisma.$wishListPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one WishList.
     * @param {wishListUpdateArgs} args - Arguments to update one WishList.
     * @example
     * // Update one WishList
     * const wishList = await prisma.wishList.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends wishListUpdateArgs>(args: Prisma.SelectSubset<T, wishListUpdateArgs<ExtArgs>>): Prisma.Prisma__wishListClient<runtime.Types.Result.GetResult<Prisma.$wishListPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more WishLists.
     * @param {wishListDeleteManyArgs} args - Arguments to filter WishLists to delete.
     * @example
     * // Delete a few WishLists
     * const { count } = await prisma.wishList.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends wishListDeleteManyArgs>(args?: Prisma.SelectSubset<T, wishListDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more WishLists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {wishListUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WishLists
     * const wishList = await prisma.wishList.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends wishListUpdateManyArgs>(args: Prisma.SelectSubset<T, wishListUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more WishLists and returns the data updated in the database.
     * @param {wishListUpdateManyAndReturnArgs} args - Arguments to update many WishLists.
     * @example
     * // Update many WishLists
     * const wishList = await prisma.wishList.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more WishLists and only return the `id`
     * const wishListWithIdOnly = await prisma.wishList.updateManyAndReturn({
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
    updateManyAndReturn<T extends wishListUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, wishListUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$wishListPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one WishList.
     * @param {wishListUpsertArgs} args - Arguments to update or create a WishList.
     * @example
     * // Update or create a WishList
     * const wishList = await prisma.wishList.upsert({
     *   create: {
     *     // ... data to create a WishList
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WishList we want to update
     *   }
     * })
     */
    upsert<T extends wishListUpsertArgs>(args: Prisma.SelectSubset<T, wishListUpsertArgs<ExtArgs>>): Prisma.Prisma__wishListClient<runtime.Types.Result.GetResult<Prisma.$wishListPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of WishLists.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {wishListCountArgs} args - Arguments to filter WishLists to count.
     * @example
     * // Count the number of WishLists
     * const count = await prisma.wishList.count({
     *   where: {
     *     // ... the filter for the WishLists we want to count
     *   }
     * })
    **/
    count<T extends wishListCountArgs>(args?: Prisma.Subset<T, wishListCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], WishListCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a WishList.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WishListAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends WishListAggregateArgs>(args: Prisma.Subset<T, WishListAggregateArgs>): Prisma.PrismaPromise<GetWishListAggregateType<T>>;
    /**
     * Group by WishList.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {wishListGroupByArgs} args - Group by arguments.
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
    groupBy<T extends wishListGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: wishListGroupByArgs['orderBy'];
    } : {
        orderBy?: wishListGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, wishListGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWishListGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the wishList model
     */
    readonly fields: wishListFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for wishList.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__wishListClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    items<T extends Prisma.wishList$itemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.wishList$itemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BookPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the wishList model
 */
export interface wishListFieldRefs {
    readonly id: Prisma.FieldRef<"wishList", 'String'>;
    readonly userId: Prisma.FieldRef<"wishList", 'String'>;
}
/**
 * wishList findUnique
 */
export type wishListFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which wishList to fetch.
     */
    where: Prisma.wishListWhereUniqueInput;
};
/**
 * wishList findUniqueOrThrow
 */
export type wishListFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which wishList to fetch.
     */
    where: Prisma.wishListWhereUniqueInput;
};
/**
 * wishList findFirst
 */
export type wishListFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which wishList to fetch.
     */
    where?: Prisma.wishListWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of wishLists to fetch.
     */
    orderBy?: Prisma.wishListOrderByWithRelationInput | Prisma.wishListOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for wishLists.
     */
    cursor?: Prisma.wishListWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` wishLists from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` wishLists.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of wishLists.
     */
    distinct?: Prisma.WishListScalarFieldEnum | Prisma.WishListScalarFieldEnum[];
};
/**
 * wishList findFirstOrThrow
 */
export type wishListFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which wishList to fetch.
     */
    where?: Prisma.wishListWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of wishLists to fetch.
     */
    orderBy?: Prisma.wishListOrderByWithRelationInput | Prisma.wishListOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for wishLists.
     */
    cursor?: Prisma.wishListWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` wishLists from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` wishLists.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of wishLists.
     */
    distinct?: Prisma.WishListScalarFieldEnum | Prisma.WishListScalarFieldEnum[];
};
/**
 * wishList findMany
 */
export type wishListFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which wishLists to fetch.
     */
    where?: Prisma.wishListWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of wishLists to fetch.
     */
    orderBy?: Prisma.wishListOrderByWithRelationInput | Prisma.wishListOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing wishLists.
     */
    cursor?: Prisma.wishListWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` wishLists from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` wishLists.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of wishLists.
     */
    distinct?: Prisma.WishListScalarFieldEnum | Prisma.WishListScalarFieldEnum[];
};
/**
 * wishList create
 */
export type wishListCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a wishList.
     */
    data: Prisma.XOR<Prisma.wishListCreateInput, Prisma.wishListUncheckedCreateInput>;
};
/**
 * wishList createMany
 */
export type wishListCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many wishLists.
     */
    data: Prisma.wishListCreateManyInput | Prisma.wishListCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * wishList createManyAndReturn
 */
export type wishListCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wishList
     */
    select?: Prisma.wishListSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the wishList
     */
    omit?: Prisma.wishListOmit<ExtArgs> | null;
    /**
     * The data used to create many wishLists.
     */
    data: Prisma.wishListCreateManyInput | Prisma.wishListCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.wishListIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * wishList update
 */
export type wishListUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a wishList.
     */
    data: Prisma.XOR<Prisma.wishListUpdateInput, Prisma.wishListUncheckedUpdateInput>;
    /**
     * Choose, which wishList to update.
     */
    where: Prisma.wishListWhereUniqueInput;
};
/**
 * wishList updateMany
 */
export type wishListUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update wishLists.
     */
    data: Prisma.XOR<Prisma.wishListUpdateManyMutationInput, Prisma.wishListUncheckedUpdateManyInput>;
    /**
     * Filter which wishLists to update
     */
    where?: Prisma.wishListWhereInput;
    /**
     * Limit how many wishLists to update.
     */
    limit?: number;
};
/**
 * wishList updateManyAndReturn
 */
export type wishListUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the wishList
     */
    select?: Prisma.wishListSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the wishList
     */
    omit?: Prisma.wishListOmit<ExtArgs> | null;
    /**
     * The data used to update wishLists.
     */
    data: Prisma.XOR<Prisma.wishListUpdateManyMutationInput, Prisma.wishListUncheckedUpdateManyInput>;
    /**
     * Filter which wishLists to update
     */
    where?: Prisma.wishListWhereInput;
    /**
     * Limit how many wishLists to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.wishListIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * wishList upsert
 */
export type wishListUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the wishList to update in case it exists.
     */
    where: Prisma.wishListWhereUniqueInput;
    /**
     * In case the wishList found by the `where` argument doesn't exist, create a new wishList with this data.
     */
    create: Prisma.XOR<Prisma.wishListCreateInput, Prisma.wishListUncheckedCreateInput>;
    /**
     * In case the wishList was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.wishListUpdateInput, Prisma.wishListUncheckedUpdateInput>;
};
/**
 * wishList delete
 */
export type wishListDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which wishList to delete.
     */
    where: Prisma.wishListWhereUniqueInput;
};
/**
 * wishList deleteMany
 */
export type wishListDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which wishLists to delete
     */
    where?: Prisma.wishListWhereInput;
    /**
     * Limit how many wishLists to delete.
     */
    limit?: number;
};
/**
 * wishList.items
 */
export type wishList$itemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Book
     */
    select?: Prisma.BookSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Book
     */
    omit?: Prisma.BookOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.BookInclude<ExtArgs> | null;
    where?: Prisma.BookWhereInput;
    orderBy?: Prisma.BookOrderByWithRelationInput | Prisma.BookOrderByWithRelationInput[];
    cursor?: Prisma.BookWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BookScalarFieldEnum | Prisma.BookScalarFieldEnum[];
};
/**
 * wishList without action
 */
export type wishListDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=wishList.d.ts.map