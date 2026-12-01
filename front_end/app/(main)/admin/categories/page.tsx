import { CategoriesManager } from "@/features/categoriesManagment/components/CategoriesManager"
import Pagination from "@/features/booksStore/components/Pagination";
import { Suspense } from "react";
import { getCategoriesA } from "@/features/categories/api/getCategories";
export const metadata = {
  title: "Categories",
  description: "Manage book categories on LibroDiscovery.",
};

interface searchParams {
    searchParams: Promise<{pageSize?:string,currentPage?:string}>
}
export default async function AdminCategoriesPage({ searchParams }: searchParams) {
    const params = await searchParams;
    const response = await getCategoriesA({
    pageSize: params.pageSize ?? "3",
    currentPage: params.currentPage??"1",
  });

    return (
            <div className="min-h-screen  ">
            <Suspense fallback={null}>
            <CategoriesManager categories={response.data.categories} />
            </Suspense>
             <Suspense fallback={null}>
                <Pagination totalPages={response.data.totalPages}  currentPage={response.data.currentPage} searchParams={params} />
            </Suspense>
            </div>
            
    )
}
