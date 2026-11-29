"use client";

import { useEffect, useState } from "react";
import { Tag } from "lucide-react";
import { useApplyCoupon } from "@/features/cart/hooks/useApplyCoupon";
import { useRemoveCoupon } from "@/features/cart/hooks/useRemoveCoupon";
import { ErrorFormate } from "@/features/cart/utils/errorFormate";
import { useRouter } from "next/navigation";

interface CouponCodeProps {
  appliedCoupon?: string;
}

export default function CouponCode({ appliedCoupon }: CouponCodeProps) {
  const [code, setCode] = useState(appliedCoupon ? appliedCoupon : "");
  const {
    mutateAsync: applyCoupon,
    isPending: applyCouponPending,
    error: applyCouponError,
  } = useApplyCoupon();
  const {
    mutateAsync: removeCoupon,
    isPending: removeCouponPending,
    error: removeCouponError,
  } = useRemoveCoupon();
  const router = useRouter();

  const handleApplyCoupon = async (couponCode: string) => {
    await applyCoupon(couponCode);
    router.refresh();
  };

  const Remove = async (couponCode: string) => {
    await removeCoupon(couponCode);
    router.refresh();
  };

  useEffect(() => {
    setCode(appliedCoupon ?? "");
  }, [appliedCoupon]);

  const handleApply = () => {
    if (!code.trim()) return;
    handleApplyCoupon(code.trim());
  };

  return (
    <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center gap-2">
        <Tag className="h-4 w-4 text-primary" />
        <h2 className="font-serif text-2xl text-[#0F172A]">
          Coupon Code
        </h2>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={code}
          {...(appliedCoupon && { readOnly: true })}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter code here"
          className="w-full min-w-0 flex-1 rounded-xl border border-[#E2E8F0] bg-[#F7FBFE]/60 px-4 py-3 text-sm text-[#0F172A] placeholder:text-[#64748B]/60 focus:border-[#0B66D0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B66D0]/20"
        />
        {appliedCoupon ? (
          <button
            type="button"
            disabled={removeCouponPending}
            onClick={() => Remove(code)}
            className="shrink-0 cursor-pointer rounded-md bg-red-600 px-5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {removeCouponPending ? "..." : "Remove"}
          </button>
        ) : (
          <button
            type="button"
            onClick={handleApply}
            disabled={applyCouponPending || !code.trim()}
            className="shrink-0 cursor-pointer rounded-md bg-[#0B66D0] px-5 text-sm font-semibold text-white transition hover:bg-[#0953A8] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {applyCouponPending ? "..." : "Apply"}
          </button>
        )}
      </div>
      {applyCouponError && (
        <p className="mt-2 text-xs text-red-500">
          {ErrorFormate({ error: applyCouponError })}
        </p>
      )}
      {removeCouponError && (
        <p className="mt-2 text-xs text-red-500">
          {ErrorFormate({ error: removeCouponError })}
        </p>
      )}
    </section>
  );
}