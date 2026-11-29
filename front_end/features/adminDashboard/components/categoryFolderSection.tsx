"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Plus, Folder } from "lucide-react"
import { AddCategoryModal } from "@/features/categoriesManagment/components/AddCategoryModal"
import { Category } from "@/features/categoriesManagment/types/categories"

export default function CategoryFoldersSection({
    categories,
}: {
    categories: Category[]
}) {
    const [isAddOpen, setIsAddOpen] = useState(false)
    const visibleCategories = categories.slice(0, 3)

    return (
        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
                <h2 className="font-serif text-2xl text-[#0F172A]">
                    Category Folders
                </h2>
                <div className="flex items-center gap-2">
                    <Link
                        href="/admin/categories"
                        className="flex items-center gap-1 text-sm font-semibold text-primary transition hover:underline"
                    >
                        View All
                        <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                        type="button"
                        onClick={() => setIsAddOpen(true)}
                        aria-label="Add category"
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-primary/10 text-primary transition hover:bg-primary/20"
                    >
                        <Plus className="h-4 w-4" />
                    </button>
                </div>
            </div>

            {visibleCategories.length === 0 ? (
                <p className="mt-6 text-sm text-[#64748B]">No categories yet.</p>
            ) : (
                <div className="mt-4 flex flex-col gap-2">
                    {visibleCategories.map((category) => (
                        <div
                            key={category.id}
                            className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F7FBFE] px-3 py-2.5 transition-colors hover:border-[#0B66D0]/30"
                        >
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <Folder className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-[#0F172A]">
                                    {category.name}
                                </p>
                                <p className="truncate text-xs text-[#64748B]">
                                    {category.slug}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <AddCategoryModal open={isAddOpen} onClose={() => setIsAddOpen(false)} />
        </section>
    )
}