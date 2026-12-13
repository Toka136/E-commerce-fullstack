"use client";

import { Mail, User, UploadCloud, X, Loader, Eye, EyeOff } from "lucide-react";
import { useFormik } from "formik";
import { useState, useRef } from "react";
import { useRegister } from "../hooks/useRegister";
import { registerInputT } from "../types/registerType";
import { registerSchema } from "../schema/registerSchema";
import Link from "next/link";

export const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { handleRegister, isPending, isSuccess } = useRegister();

  const registerFormik = useFormik<registerInputT>({
    initialValues: {
      userName: "",
      email: "",
      password: "",
      phoneNumber: "",
      image: null,
    },
    validationSchema: registerSchema,
    onSubmit: (values) => {
      handleRegister(values);
    },
  });

  // Handle image file selection/processing
  const handleImageFile = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      registerFormik.setFieldValue("image", file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Drag and Drop Handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  };

  const removeImage = () => {
    registerFormik.setFieldValue("image", null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <>
      {isSuccess && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-[#0B66D0]/30 bg-[#0B66D0]/10 p-4"
        >
          <Mail
            className="h-5 w-5 text-[#0B66D0] mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <p className="text-sm font-medium text-primary">
            We&apos;ve sent a verification email! Please check your inbox to
            complete your registration
          </p>
          <Link
            href="/login"
            className="text-sm font-medium text-primary hover:underline shrink-0"
          >
            Log In
          </Link>
        </div>
      )}
      {!isSuccess && (
        <form className="space-y-5 mt-10" onSubmit={registerFormik.handleSubmit}>
          {/* Image Drag & Drop / Select Zone */}
          <div>
            <label className="block text-sm font-medium text-[#0F172A] mb-2">
              Profile Picture
            </label>

            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleImageFile(e.target.files[0]);
                }
              }}
            />

            {!imagePreview ? (
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-4 cursor-pointer transition-colors ${
                  isDragging
                    ? "border-[#0B66D0] bg-[#F7FBFE]"
                    : "border-[#E2E8F0] hover:border-[#0B66D0]/50 bg-[#F7FBFE]/60"
                }`}
              >
                <UploadCloud className="h-8 w-8 text-[#64748B] mb-2" />
                <p className="text-xs font-medium text-[#64748B] text-center">
                  <span className="text-[#0B66D0] font-semibold">
                    Click to upload
                  </span>{" "}
                  or drag and drop
                </p>
                <p className="text-[10px] text-[#64748B]/80 mt-1">
                  PNG, JPG, or GIF
                </p>
              </div>
            ) : (
              <div className="relative flex items-center justify-center w-24 h-24 mx-auto group">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-cover rounded-full ring-2 ring-[#E2E8F0]"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute -top-1 -right-1 bg-red-500 text-white p-1 rounded-full shadow-md opacity-90 hover:opacity-100 transition-opacity"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
            {registerFormik.errors.image && registerFormik.touched.image && (
              <span className="text-red-500 text-xs mt-1 block">
                {String(registerFormik.errors.image)}
              </span>
            )}
          </div>

          {/* Username Field */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-[#0F172A] mb-2"
            >
              Username
            </label>
            <div className="relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-[#64748B]" aria-hidden="true" />
              </div>
              <input
                type="text"
                name="userName"
                id="name"
                onChange={registerFormik.handleChange}
                onBlur={registerFormik.handleBlur}
                value={registerFormik.values.userName}
                className="block w-full pl-10 pr-3 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B66D0] focus:border-transparent text-[#0F172A] placeholder-[#64748B]/60 bg-[#F7FBFE]/60 text-sm"
                placeholder="reader_libro"
              />
            </div>
            {registerFormik.errors.userName &&
              registerFormik.touched.userName && (
                <span className="text-red-500 text-xs mt-1 block">
                  {registerFormik.errors.userName}
                </span>
              )}
          </div>

          {/* phoneNumber Field */}
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-[#0F172A] mb-2"
            >
              Phone Number
            </label>
            <div className="relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-[#64748B]" aria-hidden="true" />
              </div>
              <input
                type="text"
                name="phoneNumber"
                id="phone"
                onChange={registerFormik.handleChange}
                onBlur={registerFormik.handleBlur}
                value={registerFormik.values.phoneNumber}
                className="block w-full pl-10 pr-3 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B66D0] focus:border-transparent text-[#0F172A] placeholder-[#64748B]/60 bg-[#F7FBFE]/60 text-sm"
                placeholder="+1 (123) 456-7890"
              />
            </div>
            {registerFormik.errors.phoneNumber &&
              registerFormik.touched.phoneNumber && (
                <span className="text-red-500 text-xs mt-1 block">
                  {registerFormik.errors.phoneNumber}
                </span>
              )}
          </div>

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
                onChange={registerFormik.handleChange}
                onBlur={registerFormik.handleBlur}
                value={registerFormik.values.email}
                className="block w-full pl-10 pr-3 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B66D0] focus:border-transparent text-[#0F172A] placeholder-[#64748B]/60 bg-[#F7FBFE]/60 text-sm"
                placeholder="reader@libro.com"
              />
            </div>
            {registerFormik.errors.email && registerFormik.touched.email && (
              <span className="text-red-500 text-xs mt-1 block">
                {registerFormik.errors.email}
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
            </div>
            <div className="relative rounded-md shadow-sm">
              <div
                className="absolute inset-y-0 left-0 pl-3 flex items-center cursor-pointer z-10"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff
                    className="h-5 w-5 text-[#64748B]"
                    aria-hidden="true"
                  />
                ) : (
                  <Eye className="h-5 w-5 text-[#64748B]" aria-hidden="true" />
                )}
              </div>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                id="password"
                className="block w-full pl-10 pr-3 py-3 border border-[#E2E8F0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0B66D0] focus:border-transparent text-[#0F172A] placeholder-[#64748B]/60 bg-[#F7FBFE]/60 text-sm"
                placeholder="••••••••"
                onChange={registerFormik.handleChange}
                onBlur={registerFormik.handleBlur}
                value={registerFormik.values.password}
              />
            </div>
            {registerFormik.errors.password &&
              registerFormik.touched.password && (
                <span className="text-red-500 text-xs mt-1 block">
                  {registerFormik.errors.password}
                </span>
              )}
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full cursor-pointer flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-semibold text-white bg-[#0B66D0] hover:bg-[#0953A8] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0B66D0] transition-colors duration-200"
            >
              {isPending ? <Loader /> : "Create Account"}
            </button>
          </div>
        </form>
      )}
    </>
  );
};