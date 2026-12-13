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
import { useEditAddress } from "../hooks/usEditAddress";
import { Address, editAddressParams } from "../types/address";
import { AxiosError } from "axios";
import { ErrorFormate } from "@/features/cart/utils/errorFormate";

interface EditAddressModalProps {
  open: boolean;
  onClose: () => void;
  address: Address;
  onSuccess?: () => void;
}

export default function EditAddressModal({
  open,
  onClose,
  address,
  onSuccess,
}: EditAddressModalProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { mutateAsync: editAddressApi, isPending, error } = useEditAddress();

  const handleEditAddress = async (values: AddressFormValues) => {
    const payload: editAddressParams = {
        ...values,
      };

      await editAddressApi({ data: payload, addressId: address.id });
      handleClose();
  };

  const formik = useFormik<AddressFormValues>({
    // enableReinitialize keeps the form in sync if `address` changes while
    // the modal is mounted (e.g. switching which card is being edited).
    enableReinitialize: true,
    initialValues: {
      title: address.title,
      addressLine1: address.addressLine1,
      city: address.city,
      state: address.state,
      country: address.country,
      postalCode: address.postalCode,
      mobile: address.mobile,
    },
    validationSchema: addressValidationSchema,
    onSubmit: handleEditAddress,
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
          Edit Address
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
            disabled={formik.isSubmitting || isPending || !formik.dirty}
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
     {error&& <p>{ErrorFormate({error})}</p>}
    </Dialog>
  );
}