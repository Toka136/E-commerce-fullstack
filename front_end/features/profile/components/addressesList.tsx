"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import AddressCard from "./addressCard";
import AddAddressModal from "./addAddressModal";
import { Address } from "../types/address";
import EditAddressModal from "./editAddressModal";
import { useSetAsDefault } from "../hooks/useSetAsDefault";
import { AxiosError } from "axios";
import { CircularProgress } from "@mui/material";
import { useDeleteAddress } from "../hooks/useDeleteAddress";
import DeleteAddressModal from "./deleteAddressModal";
import { toast } from "react-toastify";

export default function AddressList({ addresses }: { addresses: Address[] }) {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const { mutateAsync: setAsDefault, isPending, isError: setDefaultError } = useSetAsDefault();
  const { mutateAsync: deleteAddress, isPending: deletePending,isError } = useDeleteAddress();

  const handleEdit = (address: Address, edit: boolean) => {
    setIsEditOpen(edit);
    setSelectedAddress(address);
  };

  const handleDeleteOpen = (addressId: string) => {
    setIsDeleteOpen(true);
    setSelectedAddressId(addressId);
  };

  const handleSetDefault = async (addressId: string) => {
   await setAsDefault(addressId);
  };

  const handleDelete = async (addressId: string) => {
    await deleteAddress(addressId);
  };
  if(isError||setDefaultError){
   toast.error("Failed to update profile. Please try again.");
  }
  return (
    <>
      {(isPending || deletePending) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-[1px]">
          <CircularProgress color="inherit" />
        </div>
      )}
      <div className="flex flex-col gap-4">
        {addresses.map((address) => (
          <AddressCard
            key={address.id}
            address={address}
            onEdit={handleEdit}
            onSetDefault={handleSetDefault}
            onDelete={handleDeleteOpen}
          />
        ))}

        <button
          type="button"
          onClick={() => setIsAddOpen(true)}
          className="group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#E2E8F0] bg-white py-10 text-[#64748B] shadow-sm transition hover:border-[#0B66D0]/50 hover:bg-[#F7FBFE] hover:text-[#0F172A]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F7FBFE] text-[#0B66D0] transition group-hover:bg-primary group-hover:text-white">
            <Plus className="h-4 w-4" />
          </span>
          <span className="text-sm font-semibold">Add New Address</span>
        </button>

        <AddAddressModal
          open={isAddOpen}
          onClose={() => setIsAddOpen(false)}
        />
        {selectedAddress && (
          <EditAddressModal
            open={isEditOpen}
            onClose={() => setIsEditOpen(false)}
            address={selectedAddress}
          />
        )}
        <DeleteAddressModal
          open={isDeleteOpen}
          onClose={() => setIsDeleteOpen(false)}
          addressId={selectedAddressId || ""}
          onDelete={handleDelete}
        />
      </div>
    </>
  );
}