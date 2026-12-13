import mongoose from "mongoose";
declare const _default: mongoose.Model<{
    userId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
    updatedAt: NativeDate;
    items: mongoose.Types.DocumentArray<{
        productId: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        productId: mongoose.Types.ObjectId;
    }, {}, {}> & {
        productId: mongoose.Types.ObjectId;
    }>;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    userId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
    updatedAt: NativeDate;
    items: mongoose.Types.DocumentArray<{
        productId: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        productId: mongoose.Types.ObjectId;
    }, {}, {}> & {
        productId: mongoose.Types.ObjectId;
    }>;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    userId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
    updatedAt: NativeDate;
    items: mongoose.Types.DocumentArray<{
        productId: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        productId: mongoose.Types.ObjectId;
    }, {}, {}> & {
        productId: mongoose.Types.ObjectId;
    }>;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    userId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
    updatedAt: NativeDate;
    items: mongoose.Types.DocumentArray<{
        productId: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        productId: mongoose.Types.ObjectId;
    }, {}, {}> & {
        productId: mongoose.Types.ObjectId;
    }>;
}, mongoose.Document<unknown, {}, {
    userId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
    updatedAt: NativeDate;
    items: mongoose.Types.DocumentArray<{
        productId: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        productId: mongoose.Types.ObjectId;
    }, {}, {}> & {
        productId: mongoose.Types.ObjectId;
    }>;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    userId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
    updatedAt: NativeDate;
    items: mongoose.Types.DocumentArray<{
        productId: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        productId: mongoose.Types.ObjectId;
    }, {}, {}> & {
        productId: mongoose.Types.ObjectId;
    }>;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    userId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
    updatedAt: NativeDate;
    items: mongoose.Types.DocumentArray<{
        productId: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        productId: mongoose.Types.ObjectId;
    }, {}, {}> & {
        productId: mongoose.Types.ObjectId;
    }>;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    userId: mongoose.Types.ObjectId;
    createdAt: NativeDate;
    updatedAt: NativeDate;
    items: mongoose.Types.DocumentArray<{
        productId: mongoose.Types.ObjectId;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        productId: mongoose.Types.ObjectId;
    }, {}, {}> & {
        productId: mongoose.Types.ObjectId;
    }>;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default _default;
//# sourceMappingURL=WishList.model.d.ts.map