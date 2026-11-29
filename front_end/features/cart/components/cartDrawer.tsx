"use client";

import { Drawer, IconButton, Divider, Button } from "@mui/material";
import { X } from "lucide-react";
import { CartDrawerProps } from "../types/cart";
import SideCartItem from "./sideCartItem";
import { useCartStore } from "../store/cart-store";
import { useGetCart } from "../hooks/useGetCart";
import { useEffect } from "react";
import Link from "next/link";

export default function SideCart({
  shippingEstimate = 50.0,
}: CartDrawerProps) {
  const { data, isPending } = useGetCart();
  const cart = data?.data;
  const items = cart?.items ?? [];
  const subtotal = cart?.subtotal ?? 0;
  const { isOpen, onClose, setCount } = useCartStore();

  useEffect(() => {
    setCount(items.length);
  }, [items.length, setCount]);


  return (
    <>
      {!isPending && cart && (
        <Drawer
          anchor="right"
          open={isOpen}
          onClose={onClose}
          slotProps={{
            paper: {
              className: "w-full max-w-[380px] flex flex-col bg-[#F7FBFE]",
            },
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E8F0] bg-white">
            <h2 className="font-serif text-2xl text-[#0F172A]">Your Cart</h2>
            <IconButton onClick={onClose} size="small" aria-label="Close cart">
              <X size={20} className="text-[#64748B]" />
            </IconButton>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
            {items.length === 0 ? (
              <p className="text-sm text-[#64748B] text-center mt-8">
                Your cart is empty.
              </p>
            ) : (
              items.map((item) => (
                <div key={item.book.id}>
                  <SideCartItem
                    item={{
                      id: item.book.id,
                      title: item.book.title,
                      coverImage: item.book.coverImage,
                      quantity: item.quantity,
                      priceAtPurchase: item.book.price,
                    }}
                  />
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="px-5 py-4  bg-white">
            <div className="space-y-1.5 mb-4">
              
              
              <Divider className="my-2! border-[#E2E8F0]!" />
              <div className="flex justify-between text-base font-semibold text-[#0F172A]">
                <span>Sub Total</span>
                <span>{(Number(subtotal ?? 0))}$</span>
              </div>
            </div>

            <Button
              onClick={onClose}
              fullWidth
              variant="contained"
              disableElevation
              disabled={items.length === 0}
              className="bg-primary mt-8! hover:opacity-90 normal-case rounded-md text-sm font-semibold"
            >
              <Link
                className="flex items-center justify-center gap-2 w-full py-2"
                href="/cart"
              >
                View Cart
              </Link>
            </Button>
          </div>
        </Drawer>
      )}
    </>
  );
}