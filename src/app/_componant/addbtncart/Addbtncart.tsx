"use client"

import { Button } from '@/components/ui/button'
import React, { useContext } from 'react'
import { toast } from 'sonner'
import { cartContext } from '@/Contaxt/Contaxt';

const Addbtncart = ({id}:{id:string}) => {

const {addprodacttocart}= useContext(cartContext)

   async function handlcartbtn(){
      try {
        const data=await  addprodacttocart(id)

        if(data?.status==="success"){
            toast.success("Product added to cart successfully",{
                position:"top-center"
            })
        }else {
            const errorMessage = (data && 'message' in data) ? data.message : "Failed to add this product to cart"
            toast.error(errorMessage,{
                position:"top-center"
            })
        }
      } catch (error: unknown) {
        console.error("Add to cart error:", error)
        
        // Check if it's an authentication error
        if (error && typeof error === 'object' && 'message' in error && 
            typeof error.message === 'string' && error.message.includes("No authentication token found")) {
          toast.error("Please log in to add products to your cart", {
            position: "top-center",
            action: {
              label: "Login",
              onClick: () => window.location.href = "/login"
            }
          })
        } else {
          toast.error("Failed to add this product to cart", {
            position: "top-center"
          })
        }
      }
    }
  return (
    <div>
        <Button className="btn btn-neutral w-full p-5 rounded-2xl" onClick={handlcartbtn}>+++ Add</Button> 
    </div>
  )
}

export default Addbtncart