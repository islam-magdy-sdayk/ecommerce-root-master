"use server"

import { getmaytoken } from "@/utility/token";
import axios from "axios";


export async function Addtocard(id:string){
    try {
        const token=await getmaytoken()
        
        if (!token) {
            throw new Error("No authentication token found. Please log in.")
        }

        const values={
            productId: id
        }

        const {data}=await axios.post("https://ecommerce.routemisr.com/api/v1/cart",values,{
            headers:{
                token:token as string
            }
        })
        return data
    } catch (error: unknown) {
        console.error("Error adding product to cart:", error)
        throw error
    }
}