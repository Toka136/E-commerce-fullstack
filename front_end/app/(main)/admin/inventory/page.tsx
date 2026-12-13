import { Filter, ChevronDown, ArrowUpDown, AlertTriangle } from "lucide-react";
import { BooksTable } from "@/features/BooksManagment/components/booksTable";
import { gteBooksParams } from "@/features/userDashboard/types/books";
import { getBooksA } from "@/features/userDashboard/api/getBooks";
import { getCategoriesA } from "@/features/categories/api/getCategories";
import { AddBookParent } from "@/features/BooksManagment/components/addBookParent";
import { connection } from "next/server";
import { AdminSort } from "@/features/BooksManagment/components/adminFilterBar";
import CategoriesFilter from "@/features/booksStore/components/categoriesFilter";
import { Suspense } from "react";

export const metadata = {
  title: "Inventory",
  description: "Manage the LibroDiscovery book inventory.",
};

interface StorePageProps {
 
  searchParams: Promise<gteBooksParams>;
}

export default async function InventoryPage({ searchParams }: StorePageProps) {
  await connection();

  const params = await searchParams;

  const { data: result } = await getBooksA({
    pageSize: params.pageSize ?? "4",
    currentPage: params.currentPage,
    searchText: params.searchText,
    category: params.category,
    minPrice: params.minPrice,
    maxPrice: params.maxPrice,
    sort: params.sort,
  });
  const { data: categoriesResponse } = await getCategoriesA({
    pageSize: "100",
    currentPage: "1",
  });

  return (
    <div className="min-h-screen flex-1 overflow-y-auto bg-[#F7FBFE]">
      <div className="mx-auto max-w-container-max space-y-6 px-4 py-8 md:px-8">
        {/* Hero / action row */}
        <section className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="space-y-1">
            <h1 className="font-serif text-3xl text-[#0F172A] md:text-4xl">
              Book Catalog
            </h1>
            <p className="text-sm text-[#64748B]">
              Showing 1,284 books in your global inventory
            </p>
          </div>
          <AddBookParent categories={categoriesResponse.categories} />
        </section>
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
       <CategoriesFilter categories={categoriesResponse.categories}/>
       <AdminSort />
       </div>
        <Suspense fallback={null}>
        <BooksTable result={result} categories={categoriesResponse.categories} />
        </Suspense>
      </div>
    </div>
  );
}