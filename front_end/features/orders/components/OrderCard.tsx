import Link from "next/link";
import OrderItemThumbnails from "./OrderItemThumbnails";
import { Order } from "../types/orders";
import { formatOrderDate, getOrderNumber } from "../utils/format";
import OrderStatusBadge from "./ordersStatusBadge";

export default function OrderCard({ order }: { order: Order }) {
  const itemCount = order.orderItems.length;
  const isDelivered = order.orderStatus === "delivered";

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[#0F172A]">
            Order #{getOrderNumber(order.id)}
          </p>
          <p className="mt-0.5 text-xs text-[#64748B]">
            {formatOrderDate(order.createdAt)} • {itemCount}{" "}
            {itemCount === 1 ? "Item" : "Items"}
          </p>
        </div>
        <OrderStatusBadge status={order.orderStatus} />
      </div>

      <div className="mt-4">
        <OrderItemThumbnails items={order.orderItems} />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-lg font-bold text-[#0B66D0]">
          ${Number(order.totalPrice).toFixed(2)}
        </span>

        <div className="flex items-center gap-4">
            <Link
              href={`/orders/${order.id}`}
              className="text-sm font-medium text-primary hover:underline"
            >
              Details
            </Link>
        </div>
      </div>
    </div>
  );
}