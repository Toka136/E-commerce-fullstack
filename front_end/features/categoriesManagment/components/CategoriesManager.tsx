"use client"
import { useState } from "react"
import { Plus } from "lucide-react"
import { Category } from "../types/categories"
import { AddCategoryModal } from "./AddCategoryModal"
import { CategoriesTable } from "./CategoriesTable"

export const CategoriesManager = ({ categories }: { categories: Category[] }) => {
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)

    return (
        <div className=" bg-[#F7FBFE]">
            <div className="mx-auto max-w-container-max space-y-6 px-4 pt-8 md:px-8">
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="font-serif text-3xl text-[#0F172A] md:text-4xl">
                            Categories
                        </h1>
                        <p className="mt-1 text-sm text-filter">
                            Manage your book categories
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setIsAddModalOpen(true)}
                        className="flex cursor-pointer items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 hover:shadow-md active:scale-95"
                    >
                        <Plus className="h-4 w-4" />
                        Add Category
                    </button>
                </div>

                <CategoriesTable categories={categories} />

                <AddCategoryModal
                    open={isAddModalOpen}
                    onClose={() => setIsAddModalOpen(false)}
                />
            </div>
        </div>
    )
}