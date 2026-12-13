"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Coupon } from "../types/coupons";
import { AddCouponModal } from "./CouponModals";
import { CouponsTable } from "./CouponsTable";
import CouponFilterTabs from "./couponsFilter";

export function CouponsManager({ coupons }: { coupons: Coupon[] }) {
  const [addOpen, setAddOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl text-[#0F172A] md:text-4xl">
            Coupons
          </h1>
          <p className="mt-1 text-sm text-filter">
            Manage discount coupons
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="flex cursor-pointer items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 hover:shadow-md active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Add Coupon
        </button>
      </div>
      <CouponFilterTabs />
      <CouponsTable coupons={coupons} />
      <AddCouponModal open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  );
}