import { api } from "@/axios/api"
import { OrderStatus } from "@/features/orders/types/orders"
import { AxiosError } from "axios"

export const changeOrderStatus = async (id: string, orderStatus: OrderStatus) => {
  const res = await api.patch(`/order/changeOrderStatus/${id}`, {
   status: orderStatus,
  })
  return res.data
 
}

