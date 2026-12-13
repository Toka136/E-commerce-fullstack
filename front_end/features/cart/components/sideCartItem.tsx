import { IconButton } from "@mui/material"
import { Minus, Plus } from "lucide-react"
import Image from "next/image"
import { UICartItem } from "../types/cart";
import { useRemoveFromCartMutation } from "../hooks/useRemoveFromCart";
import { useUpdateCartMutation } from "../hooks/useUpdateCart";

interface sideCartItemProps {
  item: UICartItem;
}

export default function SideCartItem({ item }: sideCartItemProps) {
  const { mutate: updateCartMutation, isPending } = useUpdateCartMutation();
  const { mutate: removeFromCartMutation } = useRemoveFromCartMutation();

  const onQuantityChange = (quantity: number) => {
    if (quantity === 0) {
      removeFromCartMutation({ productId: item.id });
    } else {
      updateCartMutation({ productId: item.id, quantity });
    }
  };

  return (
    <div key={item.id} className="flex gap-3 rounded-xl border border-[#E2E8F0] bg-white p-2.5 shadow-sm">
      <div className="relative w-14 h-20 shrink-0 rounded-lg border border-[#E2E8F0] overflow-hidden bg-[#F7FBFE]">
        <Image
          src={`${item.coverImage}`}
          alt={item.title}
          fill
          unoptimized
          sizes="56px"
          className="object-cover"
        />
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <p className="text-sm font-semibold text-[#0F172A] truncate">
          {item.title}
        </p>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center border border-[#E2E8F0] bg-[#F7FBFE] rounded-md">
            <IconButton
              size="small"
              className="p-1! text-[#64748B] hover:text-[#0F172A]"
              onClick={() => onQuantityChange(Math.max(0, item.quantity - 1))}
              aria-label={`Decrease quantity of ${item.title}`}
              disabled={isPending}
            >
              <Minus size={14} />
            </IconButton>
            <span className="text-sm font-medium text-[#0F172A] w-5 text-center select-none">
              {item.quantity}
            </span>
            <IconButton
              size="small"
              className="!p-1 text-[#64748B] hover:text-[#0F172A]"
              onClick={() => onQuantityChange(item.quantity + 1)}
              aria-label={`Increase quantity of ${item.title}`}
              disabled={isPending}
            >
              <Plus size={14} />
            </IconButton>
          </div>

          <span className="text-sm font-semibold text-[#0B66D0]">
            {item.priceAtPurchase}
          </span>
        </div>
      </div>
    </div>
  );
}