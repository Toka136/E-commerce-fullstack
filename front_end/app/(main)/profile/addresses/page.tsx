import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getAddressesApi } from "@/features/profile/api/getAddresses";
import AddressList from "@/features/profile/components/addressesList";

export const metadata = {
  title: "Shipping Addresses",
  description: "Manage your LibroDiscovery shipping addresses.",
};

export default async function ShippingAddressesPage() {
  const { data: addresses } = await getAddressesApi();

  return (
    <div className="mx-auto flex w-full flex-col gap-4 px-4 py-6 md:w-[80%]">
      <div className="flex items-center gap-3">
        <Link
          href="/profile"
          aria-label="Back"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#64748B] transition-colors hover:bg-[#F7FBFE] hover:text-[#0F172A]"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="font-serif text-2xl text-[#0F172A]">
          Shipping Addresses
        </h1>
      </div>

      <AddressList addresses={addresses} />
    </div>
  );
}