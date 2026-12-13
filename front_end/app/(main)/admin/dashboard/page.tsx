import { getCards } from "@/features/adminDashboard/api/getCards"
import CategoryFoldersSection from "@/features/adminDashboard/components/categoryFolderSection"
import DashboardCards from "@/features/adminDashboard/components/dashBoardCards"
import RecentOrdersSection from "@/features/adminDashboard/components/recentorderssection"
import { getCategoriesA } from "@/features/categories/api/getCategories"

import { getOrdersApi } from "@/features/orders/api/getOrders"

export const metadata = {
  title: "Admin Dashboard",
  description: "Manage LibroDiscovery operations from the admin dashboard.",
};

export default async function AdminDashboardPage() {
    const [{ data: cardsData }, { data: orders }, { data: categoriesResponse }] =
        await Promise.all([getCards(), getOrdersApi(), getCategoriesA({pageSize:"3",currentPage:"1"})])

    return (
        <div className="min-h-screen bg-[#F7FBFE]">
            <div className="mx-auto max-w-container-max space-y-6 px-4 py-8 md:px-8">
                <div>
                    <h1 className="font-serif text-3xl text-[#0F172A] md:text-4xl">
                        Dashboard
                    </h1>
                    <p className="mt-1 text-sm text-[#64748B]">
                        Overview of your store
                    </p>
                </div>

                <DashboardCards data={cardsData} />

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <RecentOrdersSection orders={orders.orders} />
                    </div>
                    <CategoryFoldersSection categories={categoriesResponse.categories} />
                </div>
            </div>
        </div>
    )
}