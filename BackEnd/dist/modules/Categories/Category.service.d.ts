import { categoryI, categoryQueryI } from "./Category.types";
export declare const addCategoryS: (category: categoryI) => Promise<{
    id: string;
    name: string;
    description: string | null;
    slug: string;
}>;
export declare const getCategoryS: (slug: string) => Promise<{
    id: string;
    name: string;
    description: string | null;
    slug: string;
}>;
export declare const getCategoriesS: (query: categoryQueryI) => Promise<{
    currentPage: number;
    categories: {
        id: string;
        name: string;
        description: string | null;
        slug: string;
    }[];
    totalCount: number;
    totalPages: number;
}>;
export declare const deleteCategoryS: (id: string) => Promise<void>;
export declare const updateCategoryS: (slug: string, description: string) => Promise<{
    id: string;
    name: string;
    description: string | null;
    slug: string;
}>;
//# sourceMappingURL=Category.service.d.ts.map