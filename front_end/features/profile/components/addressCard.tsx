"use client";

import { useState, useTransition } from "react";
import { Pencil, Trash2, Phone } from "lucide-react";
import { Address } from "../types/address";

interface AddressCardProps {
  address: Address;
  onSetDefault: (addressId: string) => void;
  onEdit?: (address: Address, edit: boolean) => void;
  onDelete?: (addressId: string) => void;
}

export default function AddressCard({
  address,
  onSetDefault,
  onEdit,
  onDelete,
}: AddressCardProps) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <h3 className="font-serif text-xl text-[#0F172A]">
            {address.title}
          </h3>
          {address.isDefault && (
            <span className="rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
              Default
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Edit address"
            onClick={() => onEdit?.(address, true)}
            className="cursor-pointer text-primary transition hover:opacity-80"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Delete address"
            onClick={() => onDelete?.(address.id)}
            disabled={isPending}
            className="cursor-pointer text-red-600 transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-3 space-y-0.5 text-sm text-[#64748B]">
        <p>{address.addressLine1}</p>
        <p>
          {address.city}, {address.state} {address.postalCode}
        </p>
        <p>{address.country}</p>
      </div>

      <div className="mt-3 flex items-center gap-1.5 text-sm text-[#64748B]">
        <Phone className="h-3.5 w-3.5 text-[#0B66D0]" />
        {address.mobile}
      </div>

      {!address.isDefault && (
        <button
          type="button"
          onClick={() => onSetDefault(address.id)}
          disabled={isPending}
          className="mt-3 cursor-pointer text-sm font-semibold text-primary transition hover:underline disabled:cursor-not-allowed disabled:opacity-50"
        >
          Set as default
        </button>
      )}

      {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
    </div>
  );
}