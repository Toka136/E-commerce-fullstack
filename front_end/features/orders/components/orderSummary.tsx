"use client";

import { CartItem } from "@/features/cart/types/cart";
import { Receipt } from "lucide-react";
import BookRow from "./bookRow";
import { cartProps } from "@/features/cart/components/cartSummary";
import { formatPrice } from "@/features/userDashboard/utils/format";

interface OrderSummaryProps extends cartProps {
  items: CartItem[];
}

export default function OrderSummary({
  discountAmount,
  subtotal,
  totalPrice,
  couponCode,
  items,
}: OrderSummaryProps) {
  const shipping = 50;
  const tax = 0;
  const grandTotal = Number(totalPrice) + shipping + tax;

  return (
    <section>
      <div className="mb-3 flex items-center gap-2">
        <Receipt className="h-4 w-4 text-primary" />
        <h2 className="font-serif text-2xl text-[#0F172A]">
          Order Summary
        </h2>
      </div>

      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
        <div className="divide-y divide-[#E2E8F0]">
          {items.map((item) => (
            <BookRow key={item.book.id} item={item} />
          ))}
        </div>

        <div className="mt-3 space-y-2 border-t border-[#E2E8F0] pt-3 text-sm">
          <div className="flex justify-between text-[#64748B]">
            <span>Subtotal</span>
            <span className="font-medium text-[#0F172A]">
              ${Number(subtotal).toFixed(2)}
            </span>
          </div>
          {(discountAmount || 0) > 0 && (
            <div className="flex items-center justify-between text-[#64748B]">
              <span>{couponCode}</span>
              <span className="font-medium text-emerald-600">
                -{formatPrice(discountAmount || 0)}
              </span>
            </div>
          )}
          <div className="flex justify-between text-[#64748B]">
            <span>Shipping</span>
            <span className="font-medium text-[#0F172A]">
              ${shipping.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-[#64748B]">
            <span>Tax</span>
            <span className="font-medium text-[#0F172A]">
              ${tax.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3">
          <span className="text-base font-semibold text-[#0F172A]">
            Grand Total
          </span>
          <span className="text-lg font-bold text-primary">
            ${Number(grandTotal).toFixed(2)}
          </span>
        </div>
      </div>
    </section>
  );
}