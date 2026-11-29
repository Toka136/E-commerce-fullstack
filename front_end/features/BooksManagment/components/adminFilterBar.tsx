"use client";

import { useSearchParams } from "next/navigation";
import { ArrowDown } from "lucide-react";
import { useUpdateQuery } from "@/features/booksStore/hooks/useUpdateQuery";

export const AdminSort = () => {
  const updateQuery = useUpdateQuery();
  const searchParams = useSearchParams();

  const isActive = searchParams.get("sort") === "title-asc";

  const handleClick = () => {
    updateQuery({ sort: isActive ? "" : "title-asc" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isActive}
      className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold text-[#0F172A] transition hover:border-[#0B66D0]/40 hover:bg-[#0B66D0]/5 ${
        isActive
          ? "border-[#0B66D0]/40 bg-[#0B66D0]/5"
          : "border-[#E2E8F0] bg-[#F7FBFE]"
      }`}
    >
      <ArrowDown className="h-4 w-4 text-[#0B66D0]" />
      <span>Sort by Title</span>
    </button>
  );
};