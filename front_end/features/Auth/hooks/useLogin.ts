"use client"
import { toast } from "react-toastify"
import { Login } from "../api/loginApi"
import { loginInputT } from "../types/loginType"
import { useRouter } from "next/navigation"
export const useLogin=()=>{

  const router=useRouter()
  const handleLogin=async(data:loginInputT)=>{
    try{
    const res=await Login(data)
     toast.success("User logged in Successfully")
            setTimeout(() => {
              
              if(res.data.newUser.role.toLowerCase()==="user"){
              router.push("/dashboard")
           }
              else
                router.push("/admin/dashboard")
              //  router.refresh()
    
            }, 2000);
  }catch(err){
       const error=err as {message:string}
       if(error.message.includes("Invalid Credentials")||error.message.includes("verified"))
       toast.error(error.message)
       else
        toast.error("Something went wrong")
    }
  }
  return {handleLogin}
}