"use server"

import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";



export async function getmaytoken(){
  try {
    const x= (await cookies()).get("next-auth.session-token")?.value

    if (!x) {
        return null
    }

    const token=await decode({
        token:x,
        secret:process.env.AUTH_SECRET!
    })
    
    // The token contains the API token from the external service
    return token?.token
  } catch (error) {
    console.error("Error getting token:", error)
    return null
  }
}