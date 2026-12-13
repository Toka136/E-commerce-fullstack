import Pagination from "@/features/booksStore/components/Pagination";
import OrderFilterTabs from "@/features/orders/components/OrderFilterTabs";
import { OrderStatus } from "@/features/orders/types/orders"
import { getOrders } from "@/features/ordersManagment/api/getOrders"
import { AdminOrdersTable } from "@/features/ordersManagment/components/AdminOrdersTable"
import { Suspense } from "react";
export const metadata = {
  title: "Manage Orders",
  description: "Review and manage customer orders on LibroDiscovery.",
};

interface searchParams {
    searchParams: Promise<{pageSize?:string,currentPage?:string,status:OrderStatus|"All"}>
}
export default async function AdminOrdersPage({ searchParams }: searchParams) {
    const params = await searchParams;
    const { data } = await getOrders({
        pageSize: params.pageSize ?? "10",
        currentPage: params.currentPage??"1",
        status: params.status??"All"
    })

    return (
        <div className="min-h-screen bg-[#F7FBFE]">
            <div className="mx-auto max-w-container-max space-y-6 px-4 py-8 md:px-8">
                <div>
                    <h1 className="font-serif text-3xl text-[#0F172A] md:text-4xl">
                        Orders
                    </h1>
                    <p className="mt-1 text-sm text-[#64748B]">
                        Manage customer orders and update shipment status
                    </p>
                </div>
               <OrderFilterTabs  />
                <AdminOrdersTable orders={data.orders} />
                <Suspense fallback={null}>
                          <Pagination totalPages={data.totalPages}  currentPage={data.currentPage} searchParams={params} />
                        </Suspense>
            </div>
        </div>
    )
}