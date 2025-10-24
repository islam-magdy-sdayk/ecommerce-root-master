"use server"

import { getmaytoken } from "@/utility/token"
import axios from "axios"

export async function removCartItamssss(id:string){
   const token=await getmaytoken()
   if(!token){
    throw Error ("login farst")
   }
   
   const {data} = await axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,{
    headers:{
        token:token as string
    }
   })
   return data
}