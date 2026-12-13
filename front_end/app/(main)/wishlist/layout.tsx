import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "View the books saved to your LibroDiscovery wishlist.",
};

export default function WishlistLayout({ children }: { children: React.ReactNode }) {
  return children;
}
