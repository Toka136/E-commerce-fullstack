"use client";

import { SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useUpdateQuery } from "../hooks/useUpdateQuery";
import { SortOption } from "@/features/userDashboard/types/books";
import SortDropdown from "./SortDropdown";



export default function FilterSortBar() {
  const searchParams = useSearchParams();
  const updateQuery = useUpdateQuery();
  const sort = (searchParams.get("sort") as SortOption) ?? "Newest";

  return (
    <div className="mb-8 flex items-center gap-3 w-[90%] mx-auto mt-8">
   
      <div className="w-fit">
        <SortDropdown
          value={sort}
          onChange={(value) =>
            updateQuery({ sort: value === "newest" ? null : value })
          }
        />
      </div>
    </div>
  );
}