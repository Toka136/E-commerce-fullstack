"use client"
import WishlistPage from "@/features/wishlist/components/wishlist";
import { useGetWishlist } from "@/features/wishlist/hooks/useGetWishlist";
import { GetWishlistResponse } from "@/features/wishlist/types/wishlist";
import { LoaderC } from "@/UI/components/Loader";
import { AxiosError } from "axios";
import { useEffect } from "react";


export default  function WishlistRoute() {
  const {data:response,isLoading,error,isFetching} = useGetWishlist()
   

  useEffect(() => {
    if (error instanceof AxiosError) {
      // const 
    }
  },[error])
  return<>
  {isLoading && <LoaderC/>}
   {response && <WishlistPage items={response.data.items || []} />}
  </>
}