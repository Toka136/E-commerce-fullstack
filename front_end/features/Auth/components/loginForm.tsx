"use client";
import { Mail, Lock, Unlock } from "lucide-react";
import { loginInputT } from "../types/loginType";
import { loginSchema } from "../schema/loginSchema";
import { useLogin } from "../hooks/useLogin";
import { useFormik } from "formik";
import { useState } from "react";
import Link from "next/link";

export const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { handleLogin } = useLogin();
  const loginFrmik = useFormik<loginInputT>({
    initialValues: {
      email: "admin@gmail.com",
      password: "toka@123T",
    },
    validationSchema: loginSchema,
    onSubmit: handleLogin,
  });

  return (
    <form className="space-y-6 mt-10" onSubmit={loginFrmik.handleSubmit}>
      {/* Email Field */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-[#0F172A] mb-2"
        >
          Email Address
        </label>
        <div className="relative rounded-md shadow-sm">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Mail className="h-5 w-5 text-[#64748B]" aria-hidden="true" />
          </div>
          <input
            type="email"
            name="email"
            id="email"
            onChange={loginFrmik.handleChange}
            value={loginFrmik.values.email}
            className="block w-full pl-10 pr-3 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B66D0] focus:border-transparent text-[#0F172A] placeholder-[#64748B]/60 bg-[#F7FBFE]/60"
            placeholder="reader@libro.com"
          />
        </div>
        {loginFrmik.errors.email && (
          <span className="text-red-500 text-xs mt-1 block">
            {loginFrmik.errors.email}
          </span>
        )}
      </div>

      {/* Password Field */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-[#0F172A]"
          >
            Password
          </label>
          <div className="text-sm">
            <Link
              href="/forgot-password"
              className="text-sm font-medium text-[#0B66D0] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
        </div>
        <div className="relative rounded-md shadow-sm">
          <div
            className="absolute inset-y-0 left-0 pl-3 flex items-center cursor-pointer"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <Unlock className="h-5 w-5 text-[#64748B]" aria-hidden="true" />
            ) : (
              <Lock className="h-5 w-5 text-[#64748B]" aria-hidden="true" />
            )}
          </div>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            id="password"
            className="block w-full pl-10 pr-3 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B66D0] focus:border-transparent text-[#0F172A] placeholder-[#64748B]/60 bg-[#F7FBFE]/60"
            placeholder="••••••••"
            onChange={loginFrmik.handleChange}
            value={loginFrmik.values.password}
          />
          {loginFrmik.errors.password && loginFrmik.touched.password && (
            <span className="text-red-500 text-xs mt-1 block">
              {loginFrmik.errors.password}
            </span>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <div>
        <button
          type="submit"
          className="w-full cursor-pointer flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-semibold text-white bg-[#0B66D0] hover:bg-[#0953A8] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0B66D0] transition-colors duration-200"
        >
          Login
        </button>
      </div>
    </form>
  );
};