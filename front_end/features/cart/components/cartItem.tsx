'use client'
import { X, Minus, Plus } from "lucide-react";
import { CartItem } from "../types/cart";
import Image from "next/image";
import { formatPrice } from "@/features/userDashboard/utils/format";
import { CircularProgress } from "@mui/material";
import { useUpdateCartMutation } from "../hooks/useUpdateCart";
import { useRemoveFromCartMutation } from "../hooks/useRemoveFromCart";
import { useRouter } from "next/navigation";

type props = {
  item: CartItem;
};

export const CartItemRow = ({ item }: props) => {
  const { mutateAsync: updateCartMutation, isPending: updatePending } = useUpdateCartMutation();
  const { mutateAsync: removeFromCartMutation, isPending: deletPending } = useRemoveFromCartMutation();
  const router = useRouter();

  const onRemove = async (id: string) => {
    await removeFromCartMutation({ productId: id });
    router.refresh();
  };

  const onAdd = async (id: string, quantity: number) => {
    await updateCartMutation({ productId: id, quantity: quantity });
    router.refresh();
  };

  return (
    <>
      <div
        key={item.book.id}
        className="relative flex gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-3.5 shadow-sm"
      >
        {(deletPending || updatePending) && (
          <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-white/70 backdrop-blur-[1px]">
            <CircularProgress size={28} />
          </div>
        )}

        <div className="relative h-24 w-18 shrink-0 overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F7FBFE]">
          <Image
            src={`${item.book.coverImage}`}
            alt={`Cover of ${item.book.title}`}
            fill
            sizes="72px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="font-serif text-lg leading-snug text-[#0F172A]">
                {item.book.title}
              </h2>
            </div>
            <button
              onClick={() => onRemove(item.book.id)}
              aria-label={`Remove ${item.book.title} from cart`}
              className="cursor-pointer rounded-full p-1 text-[#64748B] transition-colors hover:bg-[#F7FBFE] hover:text-red-500"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-auto flex items-end justify-between pt-2">
            <p className="text-[19px] font-bold text-[#0B66D0]">
              {formatPrice(item.priceAtPurchase)}
            </p>

            <div className="flex items-center rounded-full border border-[#E2E8F0] bg-[#F7FBFE]">
              <button
                onClick={() => onAdd(item.book.id, item.quantity - 1)}
                disabled={item.quantity <= 1}
                aria-label={`Decrease quantity of ${item.book.title}`}
                className="cursor-pointer p-2 text-[#0B66D0] transition-opacity disabled:cursor-not-allowed disabled:opacity-30"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-6 text-center text-[14px] font-semibold text-[#0F172A]">
                {item.quantity}
              </span>
              <button
                onClick={() => onAdd(item.book.id, item.quantity + 1)}
                aria-label={`Increase quantity of ${item.book.title}`}
                className="cursor-pointer p-2 text-[#0B66D0]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};