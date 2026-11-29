"use client";
import { UserIcon } from "lucide-react";
import { userProfile } from "../types/profile";
import Image from "next/image";

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export const ProfileCard = ({ user }: { user: userProfile }) => {
  const avatarUrl = user.image || undefined;
  const displayName = capitalize(user.userName);

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
      <div className="flex flex-col items-center text-center">
        <div className="relative h-24 w-24 shrink-0">
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt={displayName}
              fill
      sizes="96px"
      quality={100}
              className="h-24 w-24 rounded-full border border-[#E2E8F0] object-cover ring-4 ring-[#F7FBFE]"
            />
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F7FBFE] text-[#64748B] ring-4 ring-[#F7FBFE]">
              <UserIcon className="h-10 w-10" />
            </div>
          )}
        </div>

        <h2 className="mt-4 font-serif text-xl text-[#0F172A]">
          {displayName}
        </h2>
        <p className="mt-0.5 text-sm text-[#64748B]">{user.email}</p>
      </div>
    </div>
  );
};