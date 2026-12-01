import { X } from "lucide-react";
import { ReactNode } from "react";
import { Coupon } from "../types/coupons";
import { AddCouponForm } from "./AddCouponForm";
import { EditCouponForm } from "./EditCouponForm";

function Drawer({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`fixed inset-0 z-[100] transition-colors ${
        open ? "" : "pointer-events-none"
      }`}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-[#0F172A]/40 backdrop-blur-xs transition-opacity ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <section
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-[#E2E8F0] bg-[#F7FBFE] shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-[#E2E8F0] bg-white px-6 py-4">
          <h2 className="font-serif text-2xl text-primary">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="cursor-pointer rounded-full p-2 text-filter transition-colors hover:bg-[#F7FBFE] hover:text-[#0F172A]"
          >
            <X className="h-5 w-5" />
          </button>
        </header>
        {children}
      </section>
    </div>
  );
}

export function AddCouponModal(props: { open: boolean; onClose: () => void }) {
  return (
    <Drawer {...props} title="Add Coupon">
      <AddCouponForm handleClose={props.onClose} />
    </Drawer>
  );
}

export function EditCouponModal(props: {
  open: boolean;
  onClose: () => void;
  coupon: Coupon;
}) {
  return (
    <Drawer {...props} title="Edit Coupon">
      <EditCouponForm coupon={props.coupon} handleClose={props.onClose} />
    </Drawer>
  );
}