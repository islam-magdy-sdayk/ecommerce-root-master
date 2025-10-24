"use server"

import { getmaytoken } from "@/utility/token"
import axios from "axios"

export async function clear(){
    const token =await getmaytoken()
    if(!token){
        throw Error ("Login Farst")
    }
    const {data}=await axios.delete("https://ecommerce.routemisr.com/api/v1/cart",{
        headers:{
            token:token as string
        }
    })
    return data
}