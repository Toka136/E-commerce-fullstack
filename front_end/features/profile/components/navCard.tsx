import { ChevronRight, MapPin, Settings } from "lucide-react";
import Link from "next/link";
import { LogOutButton } from "./LogOut";

const NAV_ITEMS = [
  { label: "Shipping Addresses", icon: MapPin, to: "/profile/addresses" },
  { label: "Account Settings", icon: Settings, to: "/profile" },
];

export const NavCard = () => {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-sm">
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ label, icon: Icon, to }) => (
          <Link
            href={to}
            key={label}
            className="flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-[#64748B] transition hover:bg-[#F7FBFE] hover:text-[#0F172A]"
          >
            <span className="flex items-center gap-3">
              <Icon className="h-4 w-4" />
              {label}
            </span>
            <ChevronRight className="h-4 w-4 text-[#64748B]" />
          </Link>
        ))}

        <hr className="my-2 border-[#E2E8F0]" />

        <LogOutButton />
      </nav>
    </div>
  );
};