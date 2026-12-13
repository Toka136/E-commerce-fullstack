import { editBookI, queryI, addBookBodyI } from "./book.types";
export declare const addBook_S: (body: addBookBodyI, file?: Express.Multer.File) => Promise<{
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
export declare const editBook_S: (body: editBookI, file?: Express.Multer.File) => Promise<{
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
export declare const deleteBook_S: (id: string) => Promise<void>;
export declare const getBook_S: (id: string) => Promise<any>;
export declare const getBooks_S: (query: queryI) => Promise<any>;
//# sourceMappingURL=book.service.d.ts.map