"use client";
import { Address } from "@/features/profile/types/address";
import SavedAddressCard from "./savedAddressCard";

interface SavedAddressesSectionProps {
  selectedAddressId: string | null;
  onSelect: (address: Address) => void;
  addresses: Address[];
}

export default function SavedAddressesSection({
  selectedAddressId,
  onSelect,
  addresses,
}: SavedAddressesSectionProps) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-serif text-2xl text-[#0F172A]">
          Saved Addresses
        </h2>
      </div>

      {/*
      {isPending && (
        <p className="text-sm text-[#64748B]">Loading addresses…</p>
      )}

      {error && (
        <p className="text-sm text-red-500">Couldn't load your addresses.</p>
      )}

      {!isPending && !error && addresses.length === 0 && (
        <p className="text-sm text-[#64748B]">
          No saved addresses yet — add one or fill the form below.
        </p>
      )}
      */}

      <div className="flex flex-col gap-3">
        {addresses.map((address) => (
          <SavedAddressCard
            key={address.id}
            address={address}
            selected={address.id === selectedAddressId}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}