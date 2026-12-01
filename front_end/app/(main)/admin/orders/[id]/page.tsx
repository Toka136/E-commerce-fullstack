import Link from "next/link"
import { ArrowLeft, BookOpen } from "lucide-react"
import { getOrder } from "@/features/ordersManagment/api/getOrder"
import { formatOrderDate, getItemImageUrl, getOrderNumber } from "@/features/orders/utils/format"
import OrderStatusSelect from "@/features/ordersManagment/components/OrderStatusSelect"
import Image from "next/image"
import { formatPrice } from "@/features/userDashboard/utils/format"
import { OrderStatus } from "@/features/orders/types/orders"

export const metadata = {
  title: "Manage Order",
  description: "Review and update a LibroDiscovery customer order.",
};

interface AdminOrderDetailPageProps {
    params: Promise<{ id: string }>
}

export default async function AdminOrderDetailPage({
    params,
}: AdminOrderDetailPageProps) {
    const { id } = await params
    const { data: order } = await getOrder(id)

    return (
        <div className="min-h-screen bg-[#F7FBFE]">
            <div className="mx-auto w-full space-y-6 px-4 py-8 md:w-[80%] md:px-8">
                <div className="flex items-center gap-3">
                    <Link
                        href="/admin/orders"
                        className="rounded-full border border-[#E2E8F0] bg-white p-2 text-filter transition-colors hover:bg-[#F7FBFE] hover:text-[#0F172A]"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div>
                        <h1 className="font-serif text-3xl text-[#0F172A]">
                            Order #{getOrderNumber(order.id)}
                        </h1>
                        <p className="mt-0.5 text-sm text-filter">
                            {formatOrderDate(order.createdAt)}
                        </p>
                    </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                    <span className="text-sm font-semibold text-filter">
                        Order Status
                    </span>
                    <OrderStatusSelect
                        orderId={order.id}
                        status={order.orderStatus.toLocaleLowerCase() as OrderStatus}
                    />
                </div>

                <div className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
                    <h2 className="font-serif text-xl text-[#0F172A]">Items</h2>
                    <div className="divide-y divide-[#E2E8F0]">
                        {order.orderItems.map((item) => {
                            const imageUrl = getItemImageUrl(item.imageAtPurchase)
                            return (
                                <div key={item.id} className="flex items-center gap-4 py-3">
                                    {imageUrl ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <Image
                                            src={imageUrl}
                                            alt={item.titleAtPurchase}
                                            className="h-16 w-12 shrink-0 rounded-md border border-[#E2E8F0] object-cover"
                                            width={48}
                                            height={64}
                                            unoptimized
                                        />
                                    ) : (
                                        <div className="flex h-16 w-12 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F7FBFE] text-filter">
                                            <BookOpen className="h-5 w-5" />
                                        </div>
                                    )}
                                    <div className="flex-1">
                                        <p className="font-semibold text-[#0F172A]">
                                            {item.titleAtPurchase}
                                        </p>
                                        <p className="text-sm text-filter">
                                            Qty: {item.quantity}
                                        </p>
                                    </div>
                                    <span className="font-semibold text-[#0F172A]">
                                        ${(item.priceAtPurchase * item.quantity).toFixed(2)}
                                    </span>
                                </div>
                            )
                        })}
                    </div>
                    <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                        <span className="font-semibold text-[#0F172A]">Total</span>
                        <span className="text-lg font-bold text-primary">
                            ${formatPrice(order.totalPrice)}
                        </span>
                    </div>
                </div>

                <div className="flex w-full flex-col items-stretch justify-between gap-6 md:flex-row">
                    <div className="w-full space-y-1 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm md:w-[48%]">
                        <h2 className="mb-2 font-serif text-xl text-[#0F172A]">
                            Shipping Address
                        </h2>
                        <p className="text-sm text-filter">
                            {order.orderShippingAddress.addressLine1}
                        </p>
                        <p className="text-sm text-filter">
                            {order.orderShippingAddress.city}, {order.orderShippingAddress.state}{" "}
                            {order.orderShippingAddress.postalCode}
                        </p>
                        <p className="text-sm text-filter">
                            {order.orderShippingAddress.country}
                        </p>
                        <p className="text-sm text-filter">
                            {order.orderShippingAddress.mobile}
                        </p>
                    </div>

                    <div className="w-full space-y-1 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm md:w-[48%]">
                        <h2 className="mb-2 font-serif text-xl text-[#0F172A]">
                            Payment
                        </h2>
                        <p className="text-sm text-filter">
                            Method:{" "}
                            <span className="font-semibold uppercase text-[#0F172A]">
                                {order.paymentMethod}
                            </span>
                        </p>
                        <p className="text-sm text-filter">
                            Status:{" "}
                            <span className="font-semibold capitalize text-[#0F172A]">
                                {order.paymentStatus}
                            </span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}