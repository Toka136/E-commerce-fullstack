"use client"
import { Pencil, Trash2 } from "lucide-react"
import { useState } from "react"
import { Category } from "../types/categories"
import { EditCategoryModal } from "./EditCategoryModal"
import DeleteCategoryModal from "./DeleteCategoryModal"

const COLUMNS = [
    { label: "Category Name", className: "" },
    { label: "Slug", className: "" },
    { label: "Description", className: "" },
    { label: "Actions", className: "text-right" },
]

const CategoryRow = ({
    category,
    onEdit,
    onDelete,
}: {
    category: Category
    onEdit: (category: Category) => void
    onDelete: (id: string) => void
}) => (
    <tr className="transition-colors hover:bg-[#F7FBFE]">
        <td className="px-6 py-4 font-semibold leading-tight text-[#0F172A]">
            {category.name}
        </td>
        <td className="px-6 py-4 text-sm text-filter">{category.slug}</td>
        <td className="px-6 py-4 text-sm text-filter">
            {category.description ?? "---"}
        </td>
        <td className="px-6 py-4">
            <div className="flex justify-end gap-1">
                <button
                    type="button"
                    onClick={() => onEdit(category)}
                    aria-label={`Edit ${category.name}`}
                    className="cursor-pointer rounded-lg p-2 text-primary transition-all hover:bg-primary/10"
                >
                    <Pencil className="h-5 w-5" />
                </button>
                <button
                    type="button"
                    onClick={() => onDelete(category.id)}
                    aria-label={`Delete ${category.name}`}
                    className="cursor-pointer rounded-lg p-2 text-red-600 transition-all hover:bg-red-50"
                >
                    <Trash2 className="h-5 w-5" />
                </button>
            </div>
        </td>
    </tr>
)

export const CategoriesTable = ({ categories }: { categories: Category[] }) => {
    const [categoryToEdit, setCategoryToEdit] = useState<Category | null>(null)
    const [categoryIdToDelete, setCategoryIdToDelete] = useState<string | null>(null)

    return (
        <>
            <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                        <thead className="bg-[#F7FBFE]">
                            <tr>
                                {COLUMNS.map(({ label, className }) => (
                                    <th
                                        key={label}
                                        className={`border-b border-[#E2E8F0] px-6 py-4 text-xs font-semibold uppercase tracking-wide text-[#64748B] ${className}`}
                                    >
                                        {label}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {categories.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={COLUMNS.length}
                                        className="px-6 py-10 text-center text-sm text-filter"
                                    >
                                        No categories yet.
                                    </td>
                                </tr>
                            ) : (
                                categories.map((category) => (
                                    <CategoryRow
                                        key={category.id}
                                        category={category}
                                        onEdit={setCategoryToEdit}
                                        onDelete={setCategoryIdToDelete}
                                    />
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="border-t border-[#E2E8F0] bg-[#F7FBFE]/50 px-6 py-4">
                    <p className="text-sm text-filter">
                        {categories.length} {categories.length === 1 ? "category" : "categories"}
                    </p>
                </div>
            </div>

            {categoryToEdit && (
                <EditCategoryModal
                    open
                    onClose={() => setCategoryToEdit(null)}
                    category={categoryToEdit}
                />
            )}
            {categoryIdToDelete && (
                <DeleteCategoryModal
                    open
                    onClose={() => setCategoryIdToDelete(null)}
                    id={categoryIdToDelete}
                />
            )}
        </>
    )
}