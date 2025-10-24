"use server"

import { getmaytoken } from "@/utility/token"

export async function gatusercartaction(){
    const token = await getmaytoken()
    if(!token){
        throw Error("Login First")
    }

    const response =await fetch("https://ecommerce.routemisr.com/api/v1/cart",{
        headers:{
            token: token as string
        }
    })
    const data =await response.json()
    return data
}