import CustomPagination from "@/features/booksStore/components/Pagination";
import { getOrdersApi } from "@/features/orders/api/getOrders";
import OrdersList from "@/features/orders/components/OrdersList";
import { OrderStatus } from "@/features/orders/types/orders";
import { getOrders } from "@/features/ordersManagment/api/getOrders";
import { Suspense } from "react";
export const metadata = {
  title: "My Orders",
  description: "View and track your LibroDiscovery orders.",
};

interface searchParams {
    searchParams: Promise<{pageSize?:string,currentPage?:string,status:OrderStatus|"All"}>
}
export default async function OrdersPage({ searchParams }: searchParams) {
 const params = await searchParams;
    const { data } = await getOrders({
        pageSize: params.pageSize ?? "10",
        currentPage: params.currentPage??"1",
        status: params.status??"All"
    })
  return (
    <div className="min-h-screen bg-[#F7FBFE]">
      <div className="mx-auto flex w-full max-w-container-max flex-col gap-6 px-4 py-8 md:px-8">
        <div>
          <h1 className="font-serif text-3xl text-[#0F172A] md:text-4xl">
            My Library Shipments
          </h1>
          <p className="mt-1 text-sm text-[#64748B]">
            Track your arriving books and view past orders.
          </p>
        </div>

        <OrdersList orders={data.orders} />
        <Suspense fallback={null}>
           <CustomPagination totalPages={data.totalPages}  currentPage={data.currentPage} searchParams={params} />
             </Suspense>
      </div>
    </div>
  );
}