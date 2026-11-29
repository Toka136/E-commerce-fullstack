"use client";

import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useFormik } from "formik";
import { AddressFormValues, addressValidationSchema } from "./addressSchema";
import AddressFormFields from "./addressFormFields";
import { AxiosError } from "axios";
import { useAddAddress } from "../hooks/useAddAddress";
import { CreateAddressParams } from "../types/address";

interface AddAddressModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const initialValues: AddressFormValues = {
  title: "",
  addressLine1: "",
  city: "",
  state: "",
  country: "",
  postalCode: "",
  mobile: "",
};

export default function AddAddressModal({
  open,
  onClose,
  onSuccess,
}: AddAddressModalProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { mutateAsync: createAddressApi, isPending } = useAddAddress();

  const handleAddAddress = async (values: CreateAddressParams) => {
    try {
      await createAddressApi(values);
      handleClose();
    } catch (err) {
      const error = err as AxiosError;
      const message =
        (error.response?.data as { message?: string })?.message ??
        "Failed to update profile. Please try again.";
      setSubmitError(message);
      
    }
  };

  const formik = useFormik<AddressFormValues>({
    initialValues,
    validationSchema: addressValidationSchema,
    onSubmit: handleAddAddress,
  });

  const handleClose = () => {
    formik.resetForm();
    setSubmitError(null);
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
          Add New Address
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
          <AddressFormFields formik={formik} />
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
              "Save Address"
            )}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}