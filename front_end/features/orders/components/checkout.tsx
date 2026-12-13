"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useFormik } from "formik";
import PaymentMethodSelector from "@/features/orders/components/paymentSelector";
import { shippingInitialValues, shippingValidationSchema } from "@/features/orders/utils/Shippingform.schema";
import { ShippingFormValues, PaymentMethod } from "../types/orders";
import { Address } from "@/features/profile/types/address";
import SavedAddressesSection from "@/features/orders/components/savedAddressesSection";
import ShippingDetailsForm from "@/features/orders/components/shippingDetailsForm";
import OrderSummary from "@/features/orders/components/orderSummary";
import { useCreateOrder } from "../hooks/useCreateOrder";
import { ErrorFormate } from "@/features/cart/utils/errorFormate";
import { CartResponse } from "@/features/cart/types/cart";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/features/cart/store/cart-store";

type Props = {
  cart: CartResponse["data"];
  addresses: Address[];
};

export default function Checkout({ addresses, cart }: Props) {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("online");
  const { mutateAsync: createOrder, isPending: createOrderPending } = useCreateOrder();
  const router = useRouter();
  const { setCount } = useCartStore();
  const idempotencyKey = useRef<string | null>(null);

  const handleCreateOrder = async () => {
    if (!idempotencyKey.current) {
      idempotencyKey.current = crypto.randomUUID();
    }
    try {
      await createOrder({
        data: { address: formik.values, paymentMethod },
        idempotencyKey: idempotencyKey.current,
      });
      router.refresh();
      setCount(0);
      idempotencyKey.current = null;
    } catch (err) {
      const message = ErrorFormate({ error: err });
      setErrorMessage(message);
    }
  };

  const formik = useFormik<ShippingFormValues>({
    initialValues: shippingInitialValues,
    validationSchema: shippingValidationSchema,
    onSubmit: handleCreateOrder,
  });

  const handleSelectAddress = (address: Address) => {
    setSelectedAddressId(address.id);
    formik.setValues({
      ...formik.values,
      mobile: address.mobile,
      country: address.country,
      city: address.city,
      state: address.state,
      postalCode: address.postalCode,
      addressLine1: address.addressLine1,
      addressLine2: address.addressLine2 ?? "",
    });
  };

  if (cart?.items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7FBFE] px-4 text-center">
        <p className="font-serif text-3xl text-[#0F172A]">
          You have no books in your cart
        </p>
        <Link
          href="/books"
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#0B66D0] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0953A8]"
        >
          Explore books
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-[#F7FBFE] pb-28">
        <div className="mx-auto flex w-full max-w-container-max flex-col gap-8 px-4 py-8 md:px-8">
          <div className="text-center">
            <h2 className="font-serif text-3xl text-[#0F172A] md:text-4xl">
              Complete Your Order
            </h2>
            <p className="mt-1 text-sm text-[#64748B]">
              Just a few more details to get your books on their way.
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full md:w-[60%] h-fit space-y-6">
              <ShippingDetailsForm formik={formik} />
              <div className="flex flex-col md:flex-row">
                {cart && (
                  <div className="w-full">
                    <OrderSummary
                      items={cart.items}
                      discountAmount={cart.discountAmount ?? 0}
                      subtotal={cart.subtotal}
                      totalPrice={
                        (cart.coupon?.code ? cart.totalAfterCoupon : cart.subtotal) ?? 0
                      }
                      couponCode={cart.coupon?.code}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="w-full md:w-[40%]">
              <div className="mb-8">
                <SavedAddressesSection
                  selectedAddressId={selectedAddressId}
                  onSelect={handleSelectAddress}
                  addresses={addresses}
                />
              </div>
              <PaymentMethodSelector
                value={paymentMethod}
                onChange={setPaymentMethod}
              />
            </div>
          </div>
        </div>

        <div className="fixed inset-x-0 bottom-0 border-t border-[#E2E8F0] bg-white p-4 shadow-sm">
          <div className="mx-auto max-w-md">
            <button
              type="button"
              onClick={() => formik.handleSubmit()}
              disabled={!cart || cart.items.length === 0 || createOrderPending}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-primary py-3.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {paymentMethod === "cod" ? "Place Order" : "Continue to Payment"}
              <ArrowRight className="h-4 w-4" />
            </button>
            {errorMessage && (
              <p className="mt-2 text-center text-xs text-red-500">
                {errorMessage}
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}