"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ShoppingCart,
  Heart,
  Star,
  ChevronRight,
  Minus,
  Plus,
  Layers,
  PackageCheck,
  Loader,
} from "lucide-react";
import { BookDetails, BookReview } from "@/features/userDashboard/types/book";
import {  stockLabel } from "@/features/userDashboard/utils/format";
import { formatPrice } from "@/features/userDashboard/utils/utils";
import { useAddToCartMutation } from "@/features/cart/hooks/useAddToCart";
import { useAddToWishlist } from "@/features/wishlist/hooks/useAddToWishlist";
import { useAddReview } from "@/features/reviews/hooks/useAddReview";
import ReviewForm from "@/features/reviews/components/reviewForm";
import { ReviewCard } from "@/features/reviews/components/reviewCard";
import { useEditReview } from "@/features/reviews/hooks/useEditReview";
import { editReviewAProps } from "@/features/reviews/types/review";
import { useDeleteReview } from "@/features/reviews/hooks/useDeleteReview";
import { AxiosError } from "axios";
import { useGetWishlist } from "@/features/wishlist/hooks/useGetWishlist";
import Image from "next/image";
import { useAuth } from "@/providers/AuthProvider";
import { toast } from "react-toastify";
import { LoaderC } from "@/UI/components/Loader";

interface BookDetailProps {
  book: BookDetails;
  bookReviews: BookReview[];
}

export default function BookDetail({ book, bookReviews }: BookDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const { data: response, isLoading } = useGetWishlist();
  const [inWishlist, setInWishlist] = useState(false);
  const { isGuest, user } = useAuth();

  useEffect(() => {
    if (response) {
      const isInWishlist = response.data.items.some((item) => item.id === book.id);
      setInWishlist(isInWishlist);
    }
  }, [response, book.id]);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const coverUrl =book.coverImage
  const stock = stockLabel(book);
  const {
    mutate: addReview,
    isPending: addReviewPending,
    isError: addReviewError,
    isSuccess: addReviewSuccess,
    error: addReviewErrorData,
  } = useAddReview();
  const { mutate: editReview, isPending: editReviewPending, error: editReviewError } = useEditReview();
  const { mutate: deleteReview, isPending: deleteReviewPending, error: deleteReviewError } =
    useDeleteReview();

  const editErrorMessage =
    editReviewError instanceof AxiosError ? editReviewError.response?.data?.message : undefined;
  const addErrorMessage =
    addReviewErrorData instanceof AxiosError ? addReviewErrorData.response?.data?.message : undefined;
  const deleteErrorMessage =
    deleteReviewError instanceof AxiosError
      ? deleteReviewError.response?.data?.message
      : undefined;

  useEffect(() => {
    setErrorMessage(addErrorMessage || editErrorMessage || deleteErrorMessage || null);
  }, [addErrorMessage, editErrorMessage, deleteErrorMessage]);

  const decrement = () => setQuantity((q) => Math.max(1, q - 1));
  const increment = () => setQuantity((q) => Math.min(book.stock, q + 1));
  const { mutateAsync: addToCartMutation } = useAddToCartMutation();
  const { mutate: addToWishlist, isPending: wishlistPending } = useAddToWishlist();

  const onWishlist = () => {
    if (isGuest) {
      toast.warning("You need to login first");
      return;
    }
    addToWishlist(book.id);
  };

  const onEditReview = (data: editReviewAProps) => {
    editReview(data);
  };

  const onDeleteReview = (reviewId: string) => {
    deleteReview(reviewId);
  };

  const onAdd = async () => {
    if (isGuest) {
      toast.warning("You need to login first");
      return;
    }
    await addToCartMutation({
      productId: book.id,
      quantity: quantity,
    });
  };

  if (isLoading) return <LoaderC />;

  return (
    <>
      {!isLoading && (
        <div className="min-h-screen bg-[#F7FBFE] pb-28">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 px-4 py-3 text-[13px] text-[#64748B]"
          >
            <Link href="/" className="hover:text-[#0F172A]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href={`/books/?category=${book.category.slug}`} className="hover:text-[#0F172A]">
              {book.category.name}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="truncate font-medium text-[#0B66D0]">{book.title}</span>
          </nav>

          <div className="flex gap-6 md:flex-row flex-col">
            {/* Cover image */}
            <div className="px-4 w-full md:w-[50%] flex flex-col">
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
                <Image
                  src={coverUrl}
                  alt={`Cover of ${book.title}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 480px"
                  className="object-cover h-auto w-full"
                />
              </div>
            </div>

            {/* Main content */}
            <div className="px-4 pt-2 w-full md:w-[48%]">
              <span className="inline-block rounded-full bg-[#0B66D0]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#0B66D0]">
                {book.category.name}
              </span>

              <h1 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl lg:text-5xl capitalize leading-tight text-[#0F172A]">
                {book.title}
              </h1>
              <p className="mt-1 text-[15px] text-[#64748B]">by {book.author}</p>

              {/* Price */}
              <p className="mt-4 text-[26px] font-bold text-[#0B66D0]">
                {formatPrice(book.price)}
              </p>

              <div>
                {/* Info grid */}
                <div className="mt-5 grid grid-cols-2 gap-4 border-y border-[#E2E8F0] py-4">
                  <div className="flex items-start gap-2">
                    <Layers className="mt-0.5 h-4 w-4 text-[#64748B]" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                        Pages
                      </p>
                      <p className="text-sm font-medium text-start text-[#0F172A]">
                        {book.pages} Pages
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <PackageCheck
                      className={`mt-0.5 h-4 w-4 ${
                        stock.tone === "out"
                          ? "text-red-500"
                          : stock.tone === "low"
                          ? "text-amber-500"
                          : "text-emerald-600"
                      }`}
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                        Availability
                      </p>
                      <p
                        className={`text-sm font-medium ${
                          stock.tone === "out"
                            ? "text-red-500"
                            : stock.tone === "low"
                            ? "text-amber-600"
                            : "text-[#0F172A]"
                        }`}
                      >
                        {stock.label}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quantity + Add to cart */}
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex items-center rounded-xl border border-[#E2E8F0] bg-white">
                    <button
                      onClick={decrement}
                      disabled={quantity <= 1}
                      aria-label="Decrease quantity"
                      className="p-3 text-[#64748B] hover:text-[#0F172A] disabled:opacity-30"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center text-[15px] font-semibold text-[#0F172A]">
                      {quantity}
                    </span>
                    <button
                      onClick={increment}
                      disabled={quantity >= book.stock}
                      aria-label="Increase quantity"
                      className="p-3 text-[#64748B] hover:text-[#0F172A] disabled:opacity-30"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    onClick={onAdd}
                    disabled={book.stock === 0}
                    className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#0B66D0] py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#0953A8] disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                  </button>
                </div>

                {!inWishlist && (
                  <button
                    onClick={onWishlist}
                    className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#0B66D0]/30 bg-white py-3.5 text-[15px] font-semibold text-[#0B66D0] transition-colors hover:bg-[#0B66D0]/5"
                  >
                    {wishlistPending && <Loader className="h-4 w-4 animate-spin" />}
                    <Heart className="h-4 w-4" />
                    Save to Wishlist
                  </button>
                )}
              </div>
            </div>
          </div>

          <section className="mt-8 w-[95%] md:w-[90%] px-6">
            <p className="mt-2 text-[15px] md:text-[18px] leading-relaxed text-[#64748B]">
              {book.description}
            </p>
          </section>

          <div>
            {/* Reviews */}
            <div className="flex justify-between items-start flex-col mt-8 md:flex-row w-[90%] mx-auto gap-8">
              <div className="mt-8 md:w-[40%] w-full">
                <>
                  <div className="flex items-center gap-0.5 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-6 w-6 ${
                          i < Math.round(book.rate.average)
                            ? "fill-amber-400 text-amber-400"
                            : "fill-slate-200 text-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[18px] text-[#64748B]">
                    {book.rate.average.toFixed(1)} ({book.rate.count} Reviews)
                  </span>
                  {isGuest === true ? (
                    <p className="mt-3 text-sm text-[#64748B]">Login to add a review</p>
                  ) : (
                    <ReviewForm
                      bookId={book.id}
                      addReview={addReview}
                      isPending={addReviewPending}
                      isError={addReviewError}
                      errorMsg={errorMessage ?? ""}
                      isSuccess={addReviewSuccess}
                    />
                  )}
                </>
              </div>

              {bookReviews.length > 0 && (
                <section className="mt-8 md:w-[50%] w-full">
                  <h2 className="font-serif text-2xl text-[#0F172A]">Reader Reviews</h2>
                  <div className="mt-3 space-y-3">
                    {bookReviews.map((review) => (
                      <ReviewCard
                        key={review.id}
                        review={review}
                        access={user?.id === review.userId}
                        onEdit={onEditReview}
                        isEditing={editReviewPending}
                        onDelete={onDeleteReview}
                        isDeleting={deleteReviewPending}
                      />
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}