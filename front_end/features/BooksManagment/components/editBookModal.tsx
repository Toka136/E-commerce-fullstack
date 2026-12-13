import { X } from "lucide-react";
import { editBookModalT } from "../types/Books";
import { EditBookForm } from "./editBookFrom";

export function EditBookModal({ open, onClose, book, categories }: editBookModalT) {

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-[#0F172A]/40 backdrop-blur-xs transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        className={`fixed bottom-0 right-0 top-0 z-10 flex w-full max-w-md transform flex-col border-l border-[#E2E8F0] bg-[#F7FBFE] shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex shrink-0 items-center justify-between border-b border-[#E2E8F0] bg-white px-6 py-4">
          <h3 className="font-serif text-2xl text-primary">Edit Book</h3>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full p-2 text-[#64748B] transition-colors hover:bg-[#F7FBFE] hover:text-[#0F172A]"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto">
          <EditBookForm categories={categories} book={book} handleClose={onClose} />
        </div>
      </div>
    </div>
  );
}