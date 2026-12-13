"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { AddBookModal } from "./addBookModal";
import { Category } from "@/features/categoriesManagment/types/categories";

export const AddBookParent = ({ categories }: { categories: Category[] }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="flex cursor-pointer items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 hover:shadow-md active:scale-95"
      >
        <Plus className="h-5 w-5" />
        Add New Book
      </button>
      <AddBookModal
        categories={categories}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};