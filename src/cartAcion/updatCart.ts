"use server"

import { getmaytoken } from "@/utility/token"
import axios from "axios"

export async function updetcont(id:string,count:number){
    const token =await getmaytoken()
    if(!token){


        throw Error ("Login Farst")
    }
    const value={
        count:count
    }
    const {data}=await axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,value,{
        headers:{
            token:token as string
        }
    })
    return data
}