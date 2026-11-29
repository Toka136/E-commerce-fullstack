"use client";
import { useFormik } from "formik";
import { addBookSchema } from "../schema/addBookSchema";
import { editBookT } from "../types/Books";
import { Loader, UploadCloud, X } from "lucide-react";
import { useRef, useState } from "react";
import { UseEditBook } from "../hooks/useEditBook";
import { Category } from "@/features/categoriesManagment/types/categories";
import { AxiosError } from "axios";

export const EditBookForm = ({
  handleClose,
  book,
  categories,
}: {
  handleClose: () => void;
  book: editBookT;
  categories: Category[];
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(
    book.coverImage ?? null
  );
  const imageRef = useRef<HTMLInputElement>(null);
  const { mutateAsync: editBook, isPending: editPending } = UseEditBook();

  const handleEditBook = async (data: editBookT) => {
    try {
      await editBook(data);
      bookFormik.resetForm();
      handleClose();
    } catch (error) {
      if(error instanceof AxiosError){
        if(error.response?.data?.message){
          setError(error.response?.data?.message)
        }
      }
      else{
        setError("Something went wrong")
      }
    }
  };

  const bookFormik = useFormik<editBookT>({
    enableReinitialize: true,
    initialValues: {
      id: book?.id ?? "",
      title: book?.title ?? "",
      author: book?.author ?? "",
      slug: book?.category?.slug ?? "",
      description: book?.description ?? "",
      coverImage: book?.coverImage ?? undefined,
      price: book?.price ?? 0,
      stock: book?.stock ?? 0,
      pages: book?.pages ?? 0,
    },
    onSubmit: handleEditBook,
    validationSchema: addBookSchema,
  });

  const handleCancel = () => {
    bookFormik.resetForm();
    bookFormik.setFieldValue("coverImage", null);
    handleClose();
  };

  const handleImageFile = (file: File) => {
    if (file.type.startsWith("image/")) {
      bookFormik.setFieldValue("coverImage", file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onRemoveImage = () => {
    setImagePreview(null);
    bookFormik.setFieldValue("coverImage", undefined);

    if (imageRef.current) {
      imageRef.current.value = "";
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <>
      {book && (
        <div>
          <form
            onSubmit={bookFormik.handleSubmit}
            className="flex-1 space-y-6 overflow-y-auto p-6"
          >
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-[#0F172A]">
                Book Title
              </label>
              <input
                type="text"
                name="title"
                readOnly
                value={bookFormik.values.title}
                placeholder="e.g. The Great Adventure"
                className="w-full cursor-not-allowed rounded-xl border border-[#E2E8F0] bg-[#F7FBFE] px-4 py-3 text-sm text-[#64748B] transition-all focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#0F172A]">
                  Author
                </label>
                <input
                  type="text"
                  name="author"
                  onChange={bookFormik.handleChange}
                  onBlur={bookFormik.handleBlur}
                  value={bookFormik.values.author}
                  placeholder="Full name"
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#64748B] transition-all focus:border-[#0B66D0] focus:outline-none focus:ring-2 focus:ring-[#0B66D0]/20"
                />
                {bookFormik.errors.author && bookFormik.touched.author && (
                  <p className="text-xs font-medium text-red-500">
                    {bookFormik.errors.author}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#0F172A]">
                  Category
                </label>
                <div>
                  <select
                    name="slug"
                    onChange={bookFormik.handleChange}
                    onBlur={bookFormik.handleBlur}
                    value={bookFormik.values.slug}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-3 text-sm text-[#0F172A] transition-all focus:border-[#0B66D0] focus:outline-none focus:ring-2 focus:ring-[#0B66D0]/20"
                  >
                    <option value="">Select a category</option>
                    {categories.map((category: Category) => (
                      <option key={category.id} value={category.slug}>
                        {category.name}
                      </option>
                    ))}
                  </select>

                  {bookFormik.errors.slug && bookFormik.touched.slug && (
                    <p className="mt-1 text-xs font-medium text-red-500">
                      {bookFormik.errors.slug}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#0F172A]">
                  Retail Price ($)
                </label>
                <input
                  type="number"
                  name="price"
                  onChange={bookFormik.handleChange}
                  onBlur={bookFormik.handleBlur}
                  value={bookFormik.values.price}
                  step="0.01"
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#0F172A] transition-all focus:border-[#0B66D0] focus:outline-none focus:ring-2 focus:ring-[#0B66D0]/20"
                />
                {bookFormik.errors.price && bookFormik.touched.price && (
                  <p className="text-xs font-medium text-red-500">
                    {bookFormik.errors.price}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#0F172A]">
                  Opening Stock
                </label>
                <input
                  type="number"
                  name="stock"
                  onChange={bookFormik.handleChange}
                  onBlur={bookFormik.handleBlur}
                  value={bookFormik.values.stock}
                  step="1"
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#0F172A] transition-all focus:border-[#0B66D0] focus:outline-none focus:ring-2 focus:ring-[#0B66D0]/20"
                />
                {bookFormik.errors.stock && bookFormik.touched.stock && (
                  <p className="text-xs font-medium text-red-500">
                    {bookFormik.errors.stock}
                  </p>
                )}
              </div>
            </div>

            {/* pages */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#0F172A]">
                  Pages Number
                </label>
                <input
                  type="number"
                  name="pages"
                  onChange={bookFormik.handleChange}
                  onBlur={bookFormik.handleBlur}
                  value={bookFormik.values.pages}
                  step="1"
                  className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#0F172A] transition-all focus:border-[#0B66D0] focus:outline-none focus:ring-2 focus:ring-[#0B66D0]/20"
                />
                {bookFormik.errors.pages && bookFormik.touched.pages && (
                  <p className="text-xs font-medium text-red-500">
                    {bookFormik.errors.pages}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-[#0F172A]">
                Book Description
              </label>
              <textarea
                rows={4}
                name="description"
                onChange={bookFormik.handleChange}
                onBlur={bookFormik.handleBlur}
                value={bookFormik.values.description}
                placeholder="Brief summary of the book..."
                className="w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#64748B] transition-all focus:border-[#0B66D0] focus:outline-none focus:ring-2 focus:ring-[#0B66D0]/20"
              />
              {bookFormik.errors.description &&
                bookFormik.touched.description && (
                  <p className="text-xs font-medium text-red-500">
                    {bookFormik.errors.description}
                  </p>
                )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#0F172A]">
                Book Cover Image
              </label>

              <input
                type="file"
                className="hidden"
                accept="image/*"
                ref={imageRef}
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleImageFile(e.target.files[0]);
                  }
                }}
              />

              {!imagePreview ? (
                <div
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  onDragLeave={handleDragLeave}
                  onClick={() => imageRef.current?.click()}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-4 transition-colors ${
                    isDragging
                      ? "border-[#0B66D0] bg-[#0B66D0]/5"
                      : "border-[#E2E8F0] bg-white hover:border-[#0B66D0]/50 hover:bg-[#F7FBFE]"
                  }`}
                >
                  <UploadCloud className="mb-2 h-8 w-8 text-[#0B66D0]" />
                  <p className="text-center text-xs font-medium text-[#64748B]">
                    <span className="font-semibold text-[#0B66D0]">
                      Click to upload
                    </span>{" "}
                    or drag and drop
                  </p>
                  <p className="mt-1 text-[10px] text-[#64748B]">
                    PNG, JPG, or GIF
                  </p>
                </div>
              ) : (
                <div className="group relative mx-auto flex h-24 w-24 items-center justify-center">
                  <img
                    src={`${imagePreview}`}
                    alt="Preview"
                    className="h-full w-full rounded-full border border-[#E2E8F0] object-cover ring-2 ring-[#0B66D0]/10"
                  />
                  <button
                    type="button"
                    onClick={onRemoveImage}
                    className="absolute -right-1 -top-1 cursor-pointer rounded-full bg-red-500 p-1 text-white opacity-90 shadow-md transition-opacity hover:opacity-100"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>

            <footer className="flex gap-4 border-t border-[#E2E8F0] bg-[#F7FBFE] p-6">
              <button
                type="button"
                onClick={handleCancel}
                className="flex-1 cursor-pointer rounded-xl border border-[#E2E8F0] bg-white px-6 py-3 text-sm font-semibold text-[#64748B] transition-colors hover:bg-[#E2E8F0]/40 hover:text-[#0F172A]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={editPending}
                className="flex flex-1 cursor-pointer items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:opacity-90 hover:shadow-lg active:scale-95 disabled:opacity-60"
              >
                {editPending ? (
                  <Loader className="h-4 w-4 animate-spin" />
                ) : (
                  "Update Book"
                )}
              </button>
            </footer>
          </form>
        </div>
      )}
    </>
  );
};