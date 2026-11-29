"use client";

import { useSearchParams } from "next/navigation";
import { useUpdateQuery } from "@/features/booksStore/hooks/useUpdateQuery";

export type OrderFilter = "all" | "processing" | "shipped" | "delivered" | "cancelled"| "pending";

const TABS: { value: OrderFilter; label: string }[] = [
  { value: "all", label: "All Orders" },
  { value: "pending", label: "Pending" },
  { value: "processing", label: "Processing" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

/** Filter pills driven by ?status=value ("all" removes the param). */
export default function OrderFilterTabs() {
  const searchParams = useSearchParams();
  const updateQuery = useUpdateQuery();
  const active = (searchParams.get("status") as OrderFilter | null) ?? "all";

  return (
    <div
      className="no-scrollbar flex gap-2 overflow-x-auto"
      role="tablist"
      aria-label="Order status"
    >
      {TABS.map((tab) => {
        const isActive = tab.value === active;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() =>
              updateQuery({ status: tab.value === "all" ? null : tab.value })
            }
            className={`shrink-0 whitespace-nowrap rounded-md border px-3 py-1 text-md font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B66D0] ${
              isActive
                ? "border-primary bg-primary text-white"
                : "border-[#CBD5E1] bg-white text-[#334155] hover:bg-surface hover:text-black"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}