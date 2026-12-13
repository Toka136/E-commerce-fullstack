import { toast } from "react-toastify";
import { useAddToCartMutation } from "../hooks/useAddToCart";
import { useCartStore } from "../store/cart-store"

export const useChangeQuantity=()=>{
   // const{updateQuantity}=useCartStore()
    const { mutate: addToCartMutation, isPending } = useAddToCartMutation();
   
   const handleChangeQuantity=(id:string,quantity:number)=>{
      try{

       addToCartMutation({productId:id,quantity})
   //  updateQuantity(id,quantity)
      }
      catch(err){
        toast.error("Failed to add product to cart");
      
      }
   }
   return {handleChangeQuantity,isPending}
}