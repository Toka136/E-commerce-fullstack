import { ShoppingCart, X } from "lucide-react";
import { WishlistItem } from "../types/wishlist";
import Image from "next/image";
import { StockTone } from "../utils/wishlistFormates";
import { formatPrice } from "@/features/userDashboard/utils/format";
import { StockBadgeW } from "./stockBadgeW";
import { useMoveToCart } from "../hooks/useMoveToCart";
import { CircularProgress } from "@mui/material";
import { useDeleteFromWishlist } from "../hooks/useDeleteFromWishlist";
import Link from "next/link";

type props = {
  item: WishlistItem;
  stock: { label: string; tone: StockTone };
  isAdded: boolean;
};

export const WishlistItemCard = ({ item, stock, isAdded }: props) => {
  const { mutate: moveToCart, isPending } = useMoveToCart();
  const { mutate: deleteFromWishlist, isPending: deletePending } =
    useDeleteFromWishlist();

  const handleMoveToCart = () => {
    moveToCart(item.id);
  };

  const handleDelete = () => {
    deleteFromWishlist(item.id);
  };

  return (
    <div
      key={item.id}
      className="flex gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-sm"
    >
      <div className="relative h-28 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F7FBFE]">
        <Link href={`/books/${item.id}`}>
          <Image
            src={`${item.coverImage}`}
            alt={`Cover of ${item.title}`}
            fill
            sizes="80px"
            className="object-cover"
          />
        </Link>
      </div>

      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <StockBadgeW tone={stock.tone} label={stock.label} />
          </div>
          <button
            onClick={() => handleDelete()}
            aria-label={`Remove ${item.title} from wishlist`}
            className="cursor-pointer rounded-full p-1 text-[#64748B] transition-colors hover:bg-[#F7FBFE] hover:text-red-500"
          >
            {deletePending ? (
              <CircularProgress color="inherit" size={12} />
            ) : (
              <X className="h-4 w-4" />
            )}
          </button>
        </div>

        <h2 className="mt-1 font-serif text-lg leading-snug text-[#0F172A]">
          {item.title}
        </h2>
        <p className="text-[13px] text-[#64748B]">{item.author}</p>

        <div className="mt-auto flex items-end justify-between pt-2">
          <p className="text-[17px] font-bold text-[#0B66D0]">
            {formatPrice(item.price)}
          </p>
          <button
            onClick={() => handleMoveToCart()}
            disabled={item.stock === 0}
            aria-label={`Add ${item.title} to cart`}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md bg-[#0B66D0] text-white transition-colors hover:bg-[#0953A8] disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {isPending ? (
              <CircularProgress color="inherit" size={12} />
            ) : (
              <ShoppingCart className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};