'use client'

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, XCircle, Loader } from 'lucide-react';
import { useVerifyEmail } from '../hooks/useVerifyEmail';

export const VerifyEmail = () => {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const { isLoading, isSuccess, isError, data, errorMessage } = useVerifyEmail(token);

  return (
    <div className="mt-10 flex flex-col items-center justify-center text-center space-y-4 pt-24 px-4">
      {!token && (
        <>
          <XCircle className="h-12 w-12 text-red-500" />
          <h2 className="font-serif text-2xl text-[#0F172A]">Invalid verification link</h2>
          <p className="text-sm text-[#64748B]">The verification token is missing from the link.</p>
        </>
      )}

      {token && isLoading && (
        <>
          <Loader className="h-12 w-12 text-[#0B66D0] animate-spin" />
          <h2 className="font-serif text-2xl text-[#0F172A]">Verifying your email...</h2>
          <p className="text-sm text-[#64748B]">This will only take a moment.</p>
        </>
      )}

      {isSuccess && (
        <div className="flex w-full max-w-lg flex-col items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
          <CheckCircle2 className="h-12 w-12 text-[#0B66D0]" />
          <h2 className="font-serif text-2xl text-[#0F172A]">Email verified!</h2>
          <p className="text-sm text-[#64748B]">
            {data?.message ?? "Your account is ready. You can now log in."}
          </p>
          <Link
            href="/login"
            className="w-fit flex justify-center py-3 px-6 rounded-md shadow-sm text-sm font-semibold text-white bg-[#0B66D0] hover:bg-[#0953A8] transition-colors duration-200"
          >
            Go to Login
          </Link>
        </div>
      )}

      {isError && (
        <>
          <XCircle className="h-12 w-12 text-red-500" />
          <h2 className="font-serif text-2xl text-[#0F172A]">Verification failed</h2>
          <p className="text-sm text-[#64748B]">{errorMessage}</p>
          <Link
            href="/register"
            className="text-sm font-semibold text-[#0B66D0] hover:underline"
          >
            Back to register
          </Link>
        </>
      )}
    </div>
  );
};