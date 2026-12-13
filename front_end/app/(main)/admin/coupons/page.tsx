import { getCoupons } from "@/features/couponsManagment/api/couponsServerApi";
import { CouponsManager } from "@/features/couponsManagment/components/CouponsManager";
import Pagination from "@/features/booksStore/components/Pagination";
import { Suspense } from "react";

export const metadata = {
  title: "Coupons",
  description: "Manage promotional coupons on LibroDiscovery.",
};

interface searchParams {
  searchParams: Promise<{ pageSize?: string; currentPage?: string; isActive: string }>;
}

export default async function AdminCouponsPage({ searchParams }: searchParams) {
  const params = await searchParams;
  const isActive =
    params.isActive === "active"
      ? "true"
      : params.isActive === "inactive"
        ? "false"
        : "all";
  const response = await getCoupons({
    pageSize: params.pageSize ?? "5",
    currentPage: params.currentPage ?? "1",
    isActive: isActive,
  });

  return (
    <div className="min-h-screen space-y-6 bg-[#F7FBFE] p-8">
      <Suspense fallback={null}>
        <CouponsManager coupons={response.data.coupons ?? []} />
      </Suspense>
      <Suspense fallback={null}>
        <Pagination
          totalPages={response.data.totalPages}
          currentPage={response.data.currentPage}
          searchParams={params}
        />
      </Suspense>
    </div>
  );
}