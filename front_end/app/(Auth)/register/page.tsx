import { RegisterForm } from "@/features/Auth/components/registerForm";
import Link from "next/link";

export const metadata = {
  title: "Create Account",
  description: "Create a LibroDiscovery account to find and order books.",
};

export default function RegisterPage() {
  return (
    <div className="bg-[#F7FBFE] flex flex-col justify-between items-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      {/* Top Header Section */}
      <div className="w-full max-w-md text-center mt-8 mb-8">
        <h1 className="font-serif text-3xl text-[#0B66D0]">LibroDiscovery</h1>
        <p className="mt-1 text-sm text-[#64748B]">
          Reconnect with your next favorite chapter.
        </p>
      </div>

      {/* Main Register Card */}
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-sm border border-[#E2E8F0] p-8 my-auto">
        <div className="mb-12">
          <h2 className="font-serif text-3xl text-[#0F172A]">Create Account</h2>
          <p className="text-sm text-[#64748B] mt-1">
            Please enter your details to create your account
          </p>
        </div>

        <RegisterForm />
      </div>

      {/* Footer Section */}
      <div className="w-full max-w-md text-center text-sm text-[#64748B] mb-4 mt-8">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-[#0B66D0] hover:underline"
        >
          Login
        </Link>
      </div>
    </div>
  );
}