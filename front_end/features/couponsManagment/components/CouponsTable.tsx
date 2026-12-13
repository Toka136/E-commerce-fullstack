"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { Coupon } from "../types/coupons";
import { EditCouponModal } from "./CouponModals";
import { CouponActions } from "./CouponActions";

const COLUMNS = [
  { label: "Code", className: "" },
  { label: "Discount", className: "" },
  { label: "Valid dates", className: "" },
  { label: "Usage", className: "" },
  { label: "Status", className: "" },
  { label: "Actions", className: "text-right" },
];

const formatDate = (date: string | Date) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const formatDiscount = (coupon: Coupon) =>
  coupon.type === "PERCENTAGE"
    ? `${coupon.discount}%`
    : `$${Number(coupon.discount).toFixed(2)}`;

const CouponRow = ({
  coupon,
  onEdit,
}: {
  coupon: Coupon;
  onEdit: (coupon: Coupon) => void;
}) => {
  const isUsed = coupon.useCount > 0;

  return (
    <tr className="transition-colors hover:bg-[#F7FBFE]">
      <td className="px-6 py-4 font-semibold text-[#0F172A]">{coupon.code}</td>
      <td className="px-6 py-4 text-sm font-bold text-[#0B66D0]">
        {formatDiscount(coupon)}
      </td>
      <td className="px-6 py-4 text-sm text-[#64748B]">
        {formatDate(coupon.startDate)} – {formatDate(coupon.endDate)}
      </td>
      <td className="px-6 py-4 text-sm text-[#64748B]">{coupon.useCount}</td>
      <td className="px-6 py-4">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            coupon.isActive
              ? "bg-green-100 text-green-800"
              : "bg-[#F1F5F9] text-[#64748B]"
          }`}
        >
          {coupon.isActive ? "Active" : "Inactive"}
        </span>
      </td>
      <td className="px-6 py-4">
        <div className="flex min-w-61.25 items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onEdit(coupon)}
            disabled={isUsed}
            aria-label={`Edit coupon ${coupon.code}`}
            title={isUsed ? "Used coupons cannot be edited" : undefined}
            className="cursor-pointer rounded-lg p-2 text-primary transition-all hover:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
          >
            <Pencil className="h-5 w-5" />
          </button>
          <CouponActions
            id={coupon.id}
            code={coupon.code}
            isActive={coupon.isActive}
            useCount={coupon.useCount}
          />
        </div>
      </td>
    </tr>
  );
};

export function CouponsTable({ coupons }: { coupons: Coupon[] }) {
  const [couponToEdit, setCouponToEdit] = useState<Coupon | null>(null);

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
              {coupons.length === 0 ? (
                <tr>
                  <td
                    colSpan={COLUMNS.length}
                    className="px-6 py-10 text-center text-sm text-[#64748B]"
                  >
                    No coupons found.
                  </td>
                </tr>
              ) : (
                coupons.map((coupon) => (
                  <CouponRow
                    key={coupon.id}
                    coupon={coupon}
                    onEdit={setCouponToEdit}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#E2E8F0] bg-[#F7FBFE]/50 px-6 py-4">
          <p className="text-sm text-[#64748B]">
            {coupons.length} {coupons.length === 1 ? "coupon" : "coupons"}
          </p>
        </div>
      </div>

      {couponToEdit && (
        <EditCouponModal
          open
          onClose={() => setCouponToEdit(null)}
          coupon={couponToEdit}
        />
      )}
    </>
  );
}