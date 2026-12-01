import { Package, Star, Heart } from "lucide-react";
import { getProfileApi } from "@/features/profile/api/getProfile";
import EditProfileButton from "@/features/profile/components/editProfileButton";

export const metadata = {
  title: "My Profile",
  description: "View and manage your LibroDiscovery profile.",
};

// Stats are not part of the user payload yet, so they stay constant for now.

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default async function ProfilePage() {
  const { data: user } = await getProfileApi();
  const displayName = capitalize(user.userName);
  const STATS = [
    { label: "Orders Placed", value: user.ordersCount ?? 0, icon: Package },
    { label: "Book Reviews", value: 12, icon: Star },
    { label: "Wishlist Items", value: user.wishListItemsCount ?? 0, icon: Heart },
  ];

  // Only render personal-info fields that actually exist on the user object.
  const personalInfoFields: { label: string; value: string }[] = [
    { label: "Full Name", value: displayName },
    { label: "Email Address", value: user.email },
    { label: "Phone Number", value: user.phoneNumber || "Not provided" },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {STATS.map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center shadow-sm"
          >
            <Icon className="h-5 w-5 text-primary" />
            <span className="text-2xl font-bold text-[#0F172A]">{value}</span>
            <span className="text-sm text-[#64748B]">{label}</span>
          </div>
        ))}
      </div>

      {/* Personal information */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl text-[#0F172A]">
            Personal Information
          </h3>
          <EditProfileButton user={user} />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {personalInfoFields.map(({ label, value }) => (
            <div key={label}>
              <p className="mb-1.5 text-xs font-medium text-[#64748B]">
                {label}
              </p>
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F7FBFE]/60 px-4 py-3 text-sm text-[#0F172A]">
                {value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}