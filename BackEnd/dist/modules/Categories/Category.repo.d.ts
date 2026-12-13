import { categoryI } from "./Category.types";
export declare const addCategory: (category: categoryI) => Promise<{
    id: string;
    name: string;
    description: string | null;
    slug: string;
}>;
export declare const getCategory: (slug: string) => Promise<{
    id: string;
    name: string;
    description: string | null;
    slug: string;
} | null>;
export declare const getCategories: (skip?: number, pageSize?: number) => Promise<{
    categories: {
        id: string;
        name: string;
        description: string | null;
        slug: string;
    }[];
    totalCount: number;
    totalPages: number;
}>;
export declare const deleteCategory: (id: string) => Promise<{
    id: string;
    name: string;
    description: string | null;
    slug: string;
}>;
export declare const updateCategory: (slug: string, description: string) => Promise<{
    id: string;
    name: string;
    description: string | null;
    slug: string;
}>;
//# sourceMappingURL=Category.repo.d.ts.map