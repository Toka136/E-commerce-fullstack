import { apiServer } from "@/axios/apiServer"
import { OrdersResponse, OrderStatus } from "@/features/orders/types/orders"
import { AxiosError } from "axios"

export const getOrders = async ({pageSize,currentPage,status}:{pageSize?:string,currentPage?:string,status:OrderStatus|"All"}): Promise<OrdersResponse> => {
    const res = await apiServer.get("order/getOrders",{
      params:{
        pageSize:pageSize??4,
        currentPage:currentPage??1,
        status:status==="All"?"":status.toLocaleUpperCase()
      }
    })
    return res.data
  
}