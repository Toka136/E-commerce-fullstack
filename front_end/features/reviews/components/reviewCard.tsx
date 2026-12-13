"use client";

import { useState } from "react";
import { BookReview } from "@/features/userDashboard/types/book";
import {
  formatPublishedDate,
  getInitials,
} from "@/features/userDashboard/utils/format";
import {
  Star,
  Pen,
  Trash2,
} from "lucide-react";

import { EditReviewForm } from "./editReviewForm";
import { DeleteReviewDialog } from "./deleteReviewDialog";
import { editReviewAProps } from "../types/review";

interface ReviewCardProps {
  review: BookReview;
  access: boolean;
  onEdit?: (data: editReviewAProps) => void;
  onDelete?: (reviewId: string) => void;
  isEditing?: boolean;
  isDeleting?: boolean;
}

export const ReviewCard = ({
  review,
  access,
  onEdit,
  onDelete,
  isEditing = false,
  isDeleting = false,
}: ReviewCardProps) => {
  const [editMode, setEditMode] = useState(false);
  const [rating, setRating] = useState(review.rating);
  const [reviewText, setReviewText] = useState(review.review);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const handleEdit = () => {
    if (!rating) return;

    onEdit?.({
      reviewId: review.id,
      rating,
      review: reviewText,
    });

    setEditMode(false);
  };

  const handleCancelEdit = () => {
    setRating(review.rating);
    setReviewText(review.review);
    setEditMode(false);
  };

  const handleDelete = () => {
    onDelete?.(review.id);
    setDeleteDialogOpen(false);
  };

  return (
    <>
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B66D0] text-[12px] font-semibold text-white">
              {getInitials(review?.user.userName ?? "?")}
            </div>

            <p className="text-[14px] font-semibold text-[#0F172A]">
              {access ? "You" : review.user?.userName ?? "Anonymous reader"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="whitespace-nowrap text-[12px] text-[#64748B]">
              {formatPublishedDate(review.updatedAt)}
            </span>

            {access && !editMode && (
              <div className="flex items-center gap-1">
                {/* Edit */}
                <button
                  type="button"
                  onClick={() => setEditMode(true)}
                  disabled={isDeleting}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#64748B] transition hover:bg-[#0B66D0]/10 hover:text-[#0B66D0] disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label="Edit review"
                >
                  <Pen className="h-3.5 w-3.5" />
                </button>

                {/* Delete */}
                <button
                  type="button"
                  onClick={() => setDeleteDialogOpen(true)}
                  disabled={isDeleting}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[#64748B] transition hover:bg-red-100 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label="Delete review"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {editMode ? (
          <EditReviewForm
            review={review}
            handleEdit={handleEdit}
            isEditing={isEditing}
            isDeleting={isDeleting}
            handleCancelEdit={handleCancelEdit}
            reviewText={reviewText}
            rating={rating}
            setRating={(rating) => setRating(rating)}
            setReviewText={(reviewText) => setReviewText(reviewText)}
          />
        ) : (
          /* ================= NORMAL VIEW ================= */
          <>
            {/* Rating */}
            <div className="mt-2 flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${
                    i < review.rating
                      ? "fill-amber-400 text-amber-400"
                      : "fill-[#CBD5E1] text-[#CBD5E1]"
                  }`}
                />
              ))}
            </div>

            {/* Review */}
            <p className="mt-2 text-[13px] leading-relaxed text-[#64748B]">
              {review.review}
            </p>
          </>
        )}
      </div>

      {/* ================= DELETE DIALOG ================= */}
      <DeleteReviewDialog
        deleteDialogOpen={deleteDialogOpen}
        setDeleteDialogOpen={(open) => setDeleteDialogOpen(open)}
        handleDelete={handleDelete}
        isDeleting={isDeleting}
      />
    </>
  );
};