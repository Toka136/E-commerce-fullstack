import { api } from "@/axios/api"
import { GetWishlistResponse } from "../types/wishlist"

export const  getWishlistA=async():Promise<GetWishlistResponse>=>{
   const res = await api.get("/wishlist/getWishList")
   const response = res.data as GetWishlistResponse;

   // A newly created wishlist can be returned before the API includes items.
   // Keep the response shape consistent for the header and dashboard cards.
   return {
     ...response,
     data: {
       ...response.data,
       items: Array.isArray(response.data?.items) ? response.data.items : [],
     },
   };


}
