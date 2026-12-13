"use client";
import Image from "next/image";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { booksTableParamsT, editBookT } from "../types/Books";
import { StockBadge } from "./StockBadge";
import CustomPagination from "@/features/booksStore/components/Pagination";
import { EditBookModal } from "./editBookModal";
import DeleteBookModal from "./DeleteBook";

const COLUMNS = [
  { label: "Book Details", className: "" },
  { label: "Category", className: "" },
  { label: "Stock", className: "text-center" },
  { label: "Price", className: "" },
  { label: "Actions", className: "text-right" },
];

const BookRow = ({
  book,
  onEdit,
  onDelete,
}: {
  book: editBookT;
  onEdit: (book: editBookT) => void;
  onDelete: (id: string) => void;
}) => (
  <tr className="transition-colors hover:bg-[#F7FBFE]">
    <td className="px-6 py-4">
      <div className="flex items-center gap-4">
        <div className="relative w-12 shrink-0 overflow-hidden rounded border border-[#E2E8F0] bg-[#F7FBFE] shadow-xs">
          <Image
            alt={book.title!}
            width={52}
            height={52}
            sizes="52px"
            className="object-contain object-center"
            unoptimized
            src={book.coverImage??""}
          />
        </div>
        <div>
          <p className="font-semibold leading-tight text-[#0F172A]">
            {book.title}
          </p>
          <p className="mt-0.5 text-sm text-[#64748B]">{book.author}</p>
        </div>
      </div>
    </td>
    <td className="px-6 py-4 text-sm text-[#64748B]">{book?.category?.name}</td>
    <td className="px-6 py-4 text-center">
      <StockBadge stock={book.stock??0} />
    </td>
    <td className="px-6 py-4 text-sm font-bold text-[#0B66D0]">
      ${Number(book.price).toFixed(2)}
    </td>
    <td className="px-6 py-4">
      <div className="flex justify-end gap-1">
        <button
          type="button"
          onClick={() => onEdit(book)}
          aria-label={`Edit ${book.title}`}
          className="cursor-pointer rounded-lg p-2 text-primary transition-all hover:bg-primary/10"
        >
          <Pencil className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(book.id)}
          aria-label={`Delete ${book.title}`}
          className="cursor-pointer rounded-lg p-2 text-red-600 transition-all hover:bg-red-50"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>
    </td>
  </tr>
);

export const BooksTable = ({ result, categories }: booksTableParamsT) => {
  const [bookToEdit, setBookToEdit] = useState<editBookT | null>(null);
  const [bookIdToDelete, setBookIdToDelete] = useState<string | null>(null);

  const books = result.books ?? [];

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
              {books.length === 0 ? (
                <tr>
                  <td
                    colSpan={COLUMNS.length}
                    className="px-6 py-10 text-center text-sm text-[#64748B]"
                  >
                    No books found.
                  </td>
                </tr>
              ) : (
                books.map((book) => (
                  <BookRow
                    key={book.id}
                    book={book}
                    onEdit={setBookToEdit}
                    onDelete={setBookIdToDelete}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        {books.length > 0 && (
          <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-[#F7FBFE]/50 px-6 py-4">
            <p className="text-sm text-[#64748B]">
              Showing {books.length} of {result.totalCount} books
            </p>
            <CustomPagination
              totalPages={result.totalPage}
              currentPage={result.currentPage}
            />
          </div>
        )}
      </div>

      {bookToEdit && (
        <EditBookModal
          open
          categories={categories}
          book={bookToEdit}
          onClose={() => setBookToEdit(null)}
        />
      )}

      {bookIdToDelete && (
        <DeleteBookModal
          open
          id={bookIdToDelete}
          onClose={() => setBookIdToDelete(null)}
        />
      )}
    </>
  );
};