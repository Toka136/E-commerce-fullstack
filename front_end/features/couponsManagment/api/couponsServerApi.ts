import { apiServer } from "@/axios/apiServer";
import { CouponInput, CouponsResponse, CouponUpdate } from "../types/coupons";



export const getCouponByCode = async (code: string) => {
  const res = await apiServer.get(`coupon/getCoupon/${encodeURIComponent(code)}`);
  return res.data;
};

export const getCoupons = async ({pageSize,currentPage,isActive}:{pageSize?:string,currentPage?:string,isActive?:string}): Promise<CouponsResponse> => {
  const res = await apiServer.get("coupon/getCoupons",{
    params: {
      pageSize,
      currentPage,
      isActive
    }
  });
  return res.data;
};


