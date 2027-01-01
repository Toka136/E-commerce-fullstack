import { apiServer } from "@/axios/apiServer"
import { AddressListResponse } from "../types/address"

export const getAddressesApi=async():Promise<AddressListResponse>=>{
    const res=await apiServer.get("address/getAddresses")
    return res.data
    
}