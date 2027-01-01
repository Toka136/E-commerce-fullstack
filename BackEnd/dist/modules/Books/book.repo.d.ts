import { Prisma } from "../../generated/prisma/client";
import { insertBookI } from "./book.types";
export declare const findBookByName: (title: string) => Promise<{
    id: string;
    imagePublicId: string;
    title: string;
    description: string;
    coverImage: string;
    author: string;
    categoryId: string;
    price: import("@prisma/client-runtime-utils").Decimal;
    stock: number;
    pages: number;
    createdAt: Date;
} | null>;
export declare const insertBook: (book: insertBookI) => Promise<{
    id: string;
    imagePublicId: string;
    title: string;
    description: string;
    coverImage: string;
    author: string;
    categoryId: string;
    price: import("@prisma/client-runtime-utils").Decimal;
    stock: number;
    pages: number;
    createdAt: Date;
}>;
export declare const findBookById: (id: string) => Promise<({
    category: {
        id: string;
        name: string;
        slug: string;
    };
    rate: {
        average: number;
        count: number;
    } | null;
} & {
    id: string;
    imagePublicId: string;
    title: string;
    description: string;
    coverImage: string;
    author: string;
    categoryId: string;
    price: import("@prisma/client-runtime-utils").Decimal;
    stock: number;
    pages: number;
    createdAt: Date;
}) | null>;
export declare const findOnlyBookById: (id: string, tx?: Prisma.TransactionClient) => Promise<{
    id: string;
    imagePublicId: string;
    title: string;
    description: string;
    coverImage: string;
    author: string;
    categoryId: string;
    price: import("@prisma/client-runtime-utils").Decimal;
    stock: number;
    pages: number;
    createdAt: Date;
} | null>;
export declare const updateBook: (book: insertBookI, id: string) => Promise<{
    id: string;
    imagePublicId: string;
    title: string;
    description: string;
    coverImage: string;
    author: string;
    categoryId: string;
    price: import("@prisma/client-runtime-utils").Decimal;
    stock: number;
    pages: number;
    createdAt: Date;
}>;
export declare const incrementStock: (bookId: string, quantity: number, tx?: Prisma.TransactionClient) => Promise<Prisma.BatchPayload>;
export declare const deleteBook: (id: string) => Promise<{
    id: string;
    imagePublicId: string;
    title: string;
    description: string;
    coverImage: string;
    author: string;
    categoryId: string;
    price: import("@prisma/client-runtime-utils").Decimal;
    stock: number;
    pages: number;
    createdAt: Date;
}>;
export declare const findBooks: (skip: number | undefined, take: number | undefined, filter: Prisma.BookWhereInput, sort: Prisma.BookOrderByWithRelationInput[]) => Promise<({
    category: {
        id: string;
        name: string;
        slug: string;
    };
} & {
    id: string;
    imagePublicId: string;
    title: string;
    description: string;
    coverImage: string;
    author: string;
    categoryId: string;
    price: import("@prisma/client-runtime-utils").Decimal;
    stock: number;
    pages: number;
    createdAt: Date;
})[]>;
export declare const getBooksCount: (filter: any) => Promise<number>;
export declare const findOrderBooks: (orderBooksIds: string[], tx?: Prisma.TransactionClient) => Promise<{
    id: string;
    imagePublicId: string;
    title: string;
    description: string;
    coverImage: string;
    author: string;
    categoryId: string;
    price: import("@prisma/client-runtime-utils").Decimal;
    stock: number;
    pages: number;
    createdAt: Date;
}[]>;
export declare const updateStock: (bookId: string, quantity: number, tx?: Prisma.TransactionClient) => Promise<boolean>;
export declare const getBooksbyCategory: (category: string) => Promise<{
    id: string;
    imagePublicId: string;
    title: string;
    description: string;
    coverImage: string;
    author: string;
    categoryId: string;
    price: import("@prisma/client-runtime-utils").Decimal;
    stock: number;
    pages: number;
    createdAt: Date;
}[]>;
export declare const addRate: (bookId: string, rate: number) => Promise<{
    id: string;
    average: number;
    count: number;
    bookId: string;
}>;
export declare const editRate: (bookId: string, rate: number, oldRate: number) => Promise<{
    id: string;
    average: number;
    count: number;
    bookId: string;
}>;
export declare const deleteRate: (bookId: string, rate: number) => Promise<{
    id: string;
    average: number;
    count: number;
    bookId: string;
}>;
export declare const booksCount: () => Promise<number>;
export declare const booksCountByDate: (startDate: Date, endDate?: Date) => Promise<number>;
export declare const booksCountWStock0: () => Promise<number>;
//# sourceMappingURL=book.repo.d.ts.map