import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Order } from "@/features/orders/types/orders"
import { getOrderNumber } from "@/features/orders/utils/format"
import OrderStatusBadge from "@/features/orders/components/ordersStatusBadge"
import { formatPrice } from "@/features/userDashboard/utils/format"

export default function RecentOrdersSection({ orders }: { orders: Order[] }) {
    const recentOrders = orders.slice(0, 5)

    return (
        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="font-serif text-2xl text-[#0F172A]">
                        Recent Orders
                    </h2>
                    <p className="mt-1 text-sm text-[#64748B]">
                        Live fulfillment state dispatching directly to warehouse log
                    </p>
                </div>
                <Link
                    href="/admin/orders"
                    className="flex shrink-0 items-center gap-1 text-sm font-semibold text-primary transition hover:underline"
                >
                    View All
                    <ArrowRight className="h-3.5 w-3.5" />
                </Link>
            </div>

            {recentOrders.length === 0 ? (
                <p className="mt-6 text-sm text-[#64748B]">No orders yet.</p>
            ) : (
                <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-140 text-left">
                        <thead>
                            <tr className="border-b border-[#E2E8F0] text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                                <th className="py-2.5 pr-4">Order ID</th>
                                <th className="py-2.5 pr-4">Book Titles</th>
                                <th className="py-2.5 pr-4">Status</th>
                                <th className="py-2.5 text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {recentOrders.map((order) => (
                                <tr
                                    key={order.id}
                                    className="transition-colors hover:bg-[#F7FBFE]"
                                >
                                    <td className="py-3 pr-4">
                                        <Link
                                            href={`/admin/orders/${order.id}`}
                                            className="text-sm font-semibold text-primary hover:underline"
                                        >
                                            {getOrderNumber(order.id)}
                                        </Link>
                                    </td>
                                    <td className="max-w-55 truncate py-3 pr-4 text-sm text-[#64748B]">
                                        {order.orderItems.map((item) => item.titleAtPurchase).join(", ")}
                                    </td>
                                    <td className="py-3 pr-4">
                                        <OrderStatusBadge status={order.orderStatus} />
                                    </td>
                                    <td className="py-3 text-right text-sm font-bold text-[#0B66D0]">
                                        ${formatPrice(order.totalPrice)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    )
}