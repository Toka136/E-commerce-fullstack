import { X } from "lucide-react";
import { Category } from "../types/categories";
import { EditCategoryForm } from "./EditCategoryForm";

interface editCategoryModalT {
    open: boolean;
    onClose: () => void;
    category: Category;
}

export function EditCategoryModal({ open, onClose, category }: editCategoryModalT) {
    return (
        <div
            className={`fixed inset-0 z-100 transition-colors ${
                open ? "" : "pointer-events-none"
            }`}
            aria-hidden={!open}
        >
            <div
                onClick={onClose}
                className={`absolute inset-0 bg-[#0F172A]/40 backdrop-blur-xs transition-opacity ${
                    open ? "opacity-100" : "opacity-0"
                }`}
            />
            <div
                className={`absolute right-0 top-0 flex h-full w-full max-w-md transform flex-col border-l border-[#E2E8F0] bg-[#F7FBFE] shadow-2xl transition-transform duration-300 ease-out ${
                    open ? "translate-x-0" : "translate-x-full"
                }`}
            >
                <header className="flex items-center justify-between border-b border-[#E2E8F0] bg-white px-6 py-4">
                    <h3 className="font-serif text-2xl text-primary">
                        Edit Category
                    </h3>
                    <button
                        type="button"
                        onClick={onClose}
                        className="cursor-pointer rounded-full p-2 text-filter transition-colors hover:bg-[#F7FBFE] hover:text-[#0F172A]"
                        aria-label="Close"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </header>

                <EditCategoryForm category={category} handleClose={onClose} />
            </div>
        </div>
    );
}