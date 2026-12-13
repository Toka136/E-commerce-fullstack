"use client";

import { useMemo, useState } from "react";

import OrderFilterTabs, { OrderFilter } from "./OrderFilterTabs";
import OrderCard from "./OrderCard";
import { Order } from "../types/orders";
import { isActiveStatus } from "../utils/orderStatus";

export default function OrdersList({ orders }: { orders: Order[] }) {



  return (
    <div className="flex flex-col gap-5">
      <OrderFilterTabs  />

      {orders.length === 0 ? (
        <p className="py-10 text-center text-sm text-[#64748B]">
          No orders here yet.
        </p>
      ) : (
        <div className="flex flex-col md:flex-row gap-4 flex-wrap justify-start">
          {orders.map((order) => (
            <div key={order.id} className="md:w-[45%] w-full">
              <OrderCard order={order} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}