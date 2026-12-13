"use client";

import { useEffect, useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { WishlistItem } from "../types/wishlist";
import { stockStatus } from "../utils/wishlistFormates";
import { WishlistItemCard } from "./wishlistItem";

type SortOption = "recent" | "price-low" | "price-high";

interface WishlistPageProps {
  items: WishlistItem[];
}

export default function WishlistPage({ items }: WishlistPageProps) {
  const [sort, setSort] = useState<SortOption>("recent");
  const [filterOpen, setFilterOpen] = useState(false);
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const sortedItems = useMemo(() => {
    const copy = [...items];
    if (sort === "price-low") copy.sort((a, b) => a.price - b.price);
    if (sort === "price-high") copy.sort((a, b) => b.price - a.price);
    return copy;
  }, [items, sort]);

  useEffect(() => {
    setAddedIds(new Set(items.map((item) => item.id)));
  }, [items]);

  return (
    <div className="min-h-screen bg-[#F7FBFE] px-4 pb-10 pt-6 md:px-8">
      {/* Title row */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-serif text-3xl text-[#0F172A] md:text-4xl">
            My Wishlist
          </h1>
          <p className="mt-1 text-[14px] text-[#64748B]">
            {sortedItems.length} {sortedItems.length === 1 ? "item" : "items"} saved
          </p>
        </div>

        <div className="relative">
          <button
            onClick={() => setFilterOpen((open) => !open)}
            className="flex cursor-pointer items-center gap-1.5 pt-1 text-[14px] font-semibold text-[#0B66D0] hover:underline"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filter
          </button>

          {filterOpen && (
            <div className="absolute right-0 z-10 mt-2 w-44 rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-lg">
              {(
                [
                  { value: "recent", label: "Recently added" },
                  { value: "price-low", label: "Price: low to high" },
                  { value: "price-high", label: "Price: high to low" },
                ] as { value: SortOption; label: string }[]
              ).map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setSort(option.value);
                    setFilterOpen(false);
                  }}
                  className={`block w-full cursor-pointer rounded-lg px-3 py-2 text-left text-[13px] transition-colors ${
                    sort === option.value
                      ? "bg-[#0B66D0]/10 font-semibold text-[#0B66D0]"
                      : "text-[#64748B] hover:bg-[#F7FBFE] hover:text-[#0F172A]"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Empty state */}
      {sortedItems.length === 0 && (
        <div className="mt-16 flex flex-col items-center text-center">
          <p className="font-serif text-2xl text-[#0F172A]">Your wishlist is empty</p>
          <p className="mt-1 text-[14px] text-[#64748B]">
            Save books you love and they&apos;ll show up here.
          </p>
        </div>
      )}

      {/* Item cards */}
      <div className="mt-5 space-y-4">
        {sortedItems.map((item) => {
          const stock = stockStatus(item);
          const isAdded = addedIds.has(item.id);

          return (
            <WishlistItemCard
              key={item.id}
              item={item}
              stock={stock}
              isAdded={isAdded}
            />
          );
        })}
      </div>
    </div>
  );
}