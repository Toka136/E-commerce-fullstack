"use client";

import { useMemo, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Avatar,
  IconButton,
  CircularProgress,
  Alert,
} from "@mui/material";
import { Pencil, User as UserIcon } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { userProfile, userProfileBase } from "../types/profile";
import { useUpdateProfile } from "../hooks/useUpdateProfile";
import { AxiosError } from "axios";
import { ErrorFormate } from "@/features/cart/utils/errorFormate";

interface EditProfileModalProps {
  open: boolean;
  onClose: () => void;
  user: userProfile;
  onSuccess?: () => void;
}

const validationSchema = Yup.object({
  userName: Yup.string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .required("Full name is required"),
  phoneNumber: Yup.string()
    .trim()
    .matches(/^\+?[0-9\s-]{7,15}$/, "Enter a valid phone number")
    .notRequired(),
  image: Yup.mixed<File>()
    .nullable()
    .test(
      "fileSize",
      "Image must be smaller than 5MB",
      (file) => !file || file.size <= 5 * 1024 * 1024
    )
    .test(
      "fileType",
      "Only JPG, PNG or WEBP images are allowed",
      (file) => !file || ["image/jpeg", "image/png", "image/webp"].includes(file.type)
    ),
});

export default function EditProfileModal({
  open,
  onClose,
  user,
  onSuccess,
}: EditProfileModalProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const existingAvatarUrl = useMemo(
    () => (user.image ? `${user.image}` : undefined),
    [user.image]
  );
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(existingAvatarUrl);
  const { mutateAsync: updateProfile, isPending } = useUpdateProfile();

  const handleSubmit = async (values: userProfileBase) => { 
    try {
      setSubmitError(null);
      await updateProfile(values);
      onSuccess?.();
      onClose();
    } catch (err) {
      const message =
        ErrorFormate({error:err})

      setSubmitError(message);

     
    }
  };

  const formik = useFormik({
    initialValues: {
      userName: user.userName ?? "",
      phoneNumber: user.phoneNumber ?? "",
      image: null as File | null,
    },
    validationSchema,
    onSubmit: handleSubmit,
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    formik.setFieldValue("image", file);
    if (file) setPreviewUrl(URL.createObjectURL(file));
  };

  const handleClose = () => {
    formik.resetForm();
    setSubmitError(null);
    setPreviewUrl(existingAvatarUrl);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          className: "rounded-2xl border border-[#E2E8F0] bg-white shadow-lg",
          sx: {
            borderRadius: "16px",
            backgroundColor: "#ffffff",
            border: "1px solid #E2E8F0",
          },
        },
      }}
    >
      <form onSubmit={formik.handleSubmit} noValidate>
        <DialogTitle
          className="font-serif text-2xl text-[#0F172A]"
          sx={{
            fontFamily: "var(--font-serif), Georgia, serif",
            fontSize: "1.5rem",
            color: "#0F172A",
          }}
        >
          Edit Profile
        </DialogTitle>

        <DialogContent
          className="flex flex-col gap-4"
          sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
        >
          {submitError && (
            <Alert severity="error" className="rounded-xl text-sm">
              {submitError}
            </Alert>
          )}

          {/* Avatar upload */}
          <div className="flex flex-col items-center gap-2 pt-1">
            <div className="relative">
              <Avatar
                src={previewUrl}
                className="border border-[#E2E8F0] bg-[#F7FBFE] text-[#64748B]"
                sx={{
                  width: 88,
                  height: 88,
                  bgcolor: "#F7FBFE",
                  color: "#64748B",
                  border: "1px solid #E2E8F0",
                }}
              >
                {!previewUrl && <UserIcon size={32} />}
              </Avatar>
              <IconButton
                component="label"
                size="small"
                className="cursor-pointer bg-[#0B66D0] text-white hover:bg-[#0953A8]"
                sx={{
                  position: "absolute",
                  bottom: -2,
                  right: -2,
                  bgcolor: "#0B66D0",
                  color: "#ffffff",
                  border: "2px solid #ffffff",
                  "&:hover": { bgcolor: "#0953A8" },
                }}
              >
                <Pencil size={14} />
                <input
                  type="file"
                  hidden
                  accept="image/png, image/jpeg, image/webp"
                  onChange={handleImageChange}
                />
              </IconButton>
            </div>
            {formik.touched.image && formik.errors.image && (
              <p className="text-xs text-red-500">{formik.errors.image}</p>
            )}
          </div>

          <TextField
            name="userName"
            label="Full Name"
            value={formik.values.userName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.userName && Boolean(formik.errors.userName)}
            helperText={formik.touched.userName && formik.errors.userName}
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                backgroundColor: "#F7FBFE",
                "& fieldset": { borderColor: "#E2E8F0" },
                "&:hover fieldset": { borderColor: "#0B66D0" },
                "&.Mui-focused fieldset": { borderColor: "#0B66D0" },
              },
            }}
          />

          <TextField
            name="phoneNumber"
            label="Phone Number"
            value={formik.values.phoneNumber}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.phoneNumber && Boolean(formik.errors.phoneNumber)}
            helperText={formik.touched.phoneNumber && formik.errors.phoneNumber}
            placeholder="+1 (555) 0123-4567"
            fullWidth
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                backgroundColor: "#F7FBFE",
                "& fieldset": { borderColor: "#E2E8F0" },
                "&:hover fieldset": { borderColor: "#0B66D0" },
                "&.Mui-focused fieldset": { borderColor: "#0B66D0" },
              },
            }}
          />
        </DialogContent>

        <DialogActions
          className="border-t border-[#E2E8F0] bg-[#F7FBFE]/60"
          sx={{ px: 3, py: 2.5 }}
        >
          <Button
            onClick={handleClose}
            disabled={formik.isSubmitting || isPending}
            className="cursor-pointer rounded-md px-4 py-2 text-sm font-medium text-[#64748B] hover:bg-[#E2E8F0]/40 hover:text-[#0F172A]"
            sx={{ color: "#64748B", textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={formik.isSubmitting || isPending}
            className="cursor-pointer rounded-md bg-primary px-5 py-2 text-sm font-semibold text-white hover:opacity-90"
            sx={{
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "6px",
              bgcolor: "var(--color-primary)",
              color: "#ffffff",
              "&:hover": { bgcolor: "var(--color-primary)", opacity: 0.9 },
            }}
          >
            {formik.isSubmitting || isPending ? (
              <CircularProgress size={20} sx={{ color: "#ffffff" }} />
            ) : (
              "Save Changes"
            )}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}