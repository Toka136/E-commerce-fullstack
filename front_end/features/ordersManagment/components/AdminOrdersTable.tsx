import Link from "next/link"
import { Eye } from "lucide-react"

import OrderStatusSelect from "./OrderStatusSelect"
import { Order, OrderStatus } from "@/features/orders/types/orders"
import { formatOrderDate, getOrderNumber } from "@/features/orders/utils/format"
import { formatPrice } from "@/features/userDashboard/utils/format"

const COLUMNS = [
    { label: "Order", className: "" },
    { label: "Items", className: "" },
    { label: "Total", className: "" },
    { label: "Payment", className: "" },
    { label: "Status", className: "" },
    { label: "Actions", className: "text-right" },
]

const OrderRow = ({ order }: { order: Order }) => {
    const itemsCount = order.orderItems.length
    const orderNumber = getOrderNumber(order.id)

    return (
        <tr className="transition-colors hover:bg-[#F7FBFE]">
            <td className="px-6 py-4">
                <p className="font-semibold leading-tight text-[#0F172A]">
                    Order #{orderNumber}
                </p>
                <p className="mt-0.5 text-sm text-[#64748B]">
                    {formatOrderDate(order.createdAt)}
                </p>
            </td>
            <td className="px-6 py-4 text-sm text-[#64748B]">
                {itemsCount} {itemsCount === 1 ? "item" : "items"}
            </td>
            <td className="px-6 py-4 text-sm font-bold text-[#0B66D0]">
                ${formatPrice(order.totalPrice)}
            </td>
            <td className="px-6 py-4 text-sm text-[#64748B]">
                <span className="font-medium uppercase text-[#0F172A]">
                    {order.paymentMethod}
                </span>
                <span className="mx-1.5">·</span>
                <span className="capitalize">{order.paymentStatus}</span>
            </td>
            <td className="px-6 py-4">
                <OrderStatusSelect
                    orderId={order.id}
                    status={order.orderStatus.toLowerCase() as OrderStatus}
                />
            </td>
            <td className="px-6 py-4 text-right">
                <Link
                    href={`/admin/orders/${order.id}`}
                    aria-label={`View details of order ${orderNumber}`}
                    className="inline-flex rounded-lg p-2 text-primary transition-all hover:bg-primary/10"
                >
                    <Eye className="h-5 w-5" />
                </Link>
            </td>
        </tr>
    )
}

export const AdminOrdersTable = ({ orders }: { orders: Order[] }) => {
    return (
        <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
            <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                    <thead className="bg-[#F7FBFE]">
                        <tr>
                            {COLUMNS.map(({ label, className }) => (
                                <th
                                    key={label}
                                    className={`border-b border-[#E2E8F0] px-6 py-4 text-xs font-semibold uppercase tracking-wide text-[#64748B] ${className}`}
                                >
                                    {label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                        {orders.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={COLUMNS.length}
                                    className="px-6 py-10 text-center text-sm text-[#64748B]"
                                >
                                    No orders found.
                                </td>
                            </tr>
                        ) : (
                            orders.map((order) => (
                                <OrderRow key={order.id} order={order} />
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <div className="border-t border-[#E2E8F0] bg-[#F7FBFE]/50 px-6 py-4">
                <p className="text-sm text-[#64748B]">
                    {orders.length} {orders.length === 1 ? "order" : "orders"}
                </p>
            </div>
        </div>
    )
}