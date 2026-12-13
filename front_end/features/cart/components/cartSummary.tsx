import { formatPrice } from "@/features/userDashboard/utils/format";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export type cartProps = {
  discountAmount: number;
  subtotal: number;
  totalPrice: number;
  couponCode?: string;
};

export const CartSummary = ({
  discountAmount,
  subtotal,
  totalPrice,
  couponCode,
}: cartProps) => {

  return (
    <section className="w-full rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
      <h2 className="font-serif text-2xl text-[#0F172A]">Order Summary</h2>

      <div className="mt-4 space-y-3 text-[14px] text-[#64748B]">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span className="font-medium text-[#0F172A]">
            {formatPrice(subtotal)}
          </span>
        </div>

        {(discountAmount || 0) > 0 && (
          <div className="flex items-center justify-between">
            <span>{couponCode}</span>
            <span className="font-medium text-emerald-600">
              -{formatPrice(discountAmount || 0)}
            </span>
          </div>
        )}
      </div>

      <div className="my-4 border-t border-[#E2E8F0]" />

      <div className="flex items-center justify-between">
        <span className="text-[15px] font-semibold text-[#0F172A]">Total</span>
        <span className="text-[22px] font-bold text-primary">
          {formatPrice(totalPrice || 0)}
        </span>
      </div>

      <Link
        href="/checkout"
        className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-primary py-3.5 text-[15px] font-semibold text-white transition hover:opacity-90"
      >
        Proceed to Checkout
        <ArrowRight className="h-4 w-4" />
      </Link>

      <button className="mt-3 w-full cursor-pointer text-center text-[14px] font-semibold text-primary hover:underline">
        Continue Shopping
      </button>
    </section>
  );
};