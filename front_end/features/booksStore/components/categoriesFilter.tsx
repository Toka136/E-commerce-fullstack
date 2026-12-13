"use client";

import { useSearchParams } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useUpdateQuery } from "../hooks/useUpdateQuery";
import { Category } from "@/features/categoriesManagment/types/categories";

/** Category filter dropdown: "All books" + one option per category (driven by ?category=slug). */
export default function CategoriesFilter({ categories }: { categories: Category[] }) {
  const searchParams = useSearchParams();
  const updateQuery = useUpdateQuery();
  const active = searchParams.get("category") ?? "";

  return (
    <div className="relative w-fit flex gap-4 items-center sm:w-64">
      <label htmlFor="category-select" className="sr-only">
        Book categories
      </label>
      <select
        id="category-select"
        value={active}
        onChange={(e) => updateQuery({ category: e.target.value || null })}
        className="bg-[#F7FBFE] outline-none w-full rounded-2xl cursor-pointer appearance-none  border border-[#CBD5E1]  py-1 px-3 text-md font-medium text-[#334155] transition-colors hover:bg-surface focus-visible:border-[#0B66D0]/40"
      >
        <option value="">All books</option>
        {categories
          .filter((c) => c.name !== "All")
          .map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
      />
    </div>
  );
}