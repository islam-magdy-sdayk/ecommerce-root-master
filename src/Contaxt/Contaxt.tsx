import { gatusercartaction } from '@/cartAcion/gatusercart'
import React, { createContext, useEffect, useState } from 'react'
import { cart, Productcart } from '../../type/cart.type'
import { Addtocard } from '@/cartAcion/addtocard'
import { removCartItamssss } from '@/cartAcion/removCartitam'
import { updetcont } from '@/cartAcion/updatCart'
import { clear } from '@/cartAcion/clirCart'





interface CartContextType {
  islodaing: boolean;
  numOfCart: number;
  totalCartPrice: number;
  proudact: Productcart[];
  addprodacttocart: (id: string) => Promise<cart | { status: string; message: string }>;
  rymovitam: (id: string) => Promise<cart | undefined>;
  updatitam: (id: string, count: number) => Promise<void>;
  clyrcartd: () => Promise<void>;
  cartId: string;
}

export const cartContext= createContext<CartContextType>({} as CartContextType)
const ContaxtProvaydar = ({children}:{children :React.ReactNode}) => {

    const [numOfCart,setNumOfCart]=useState(0)
    const [totalCartPrice,setTotalCartPrice]=useState(0)
    const [islodaing,setislodaing]=useState(false)
    const [proudact,setproudact]=useState<Productcart[]>([])
    const [cartId,setcartid]=useState("")



   async function addprodacttocart(id:string){
        try {
            const data =await Addtocard(id)
            getusrcart()
            return data

        } catch (error: unknown) {
            console.log(error);
            // Check if it's an authentication error
            if (error && typeof error === 'object' && 'message' in error && 
                typeof error.message === 'string' && error.message.includes("No authentication token found")) {
                return { status: "error", message: "Please log in to add products to your cart" }
            }
            return { status: "error", message: "Failed to add product to cart" }
        }
    }

    async function rymovitam(id:string){

        try{

        const data:cart =await removCartItamssss(id)
        setNumOfCart(data.numOfCartItems)
        setTotalCartPrice(data.data.totalCartPrice)
        setproudact(data.data.products)
            return data
        }
        catch{
            // Handle error silently
        }
    }
    async function updatitam(id:string ,count:number){
        try {
            const data =await updetcont(id,count)
        setNumOfCart(data.numOfCartItems)
        setTotalCartPrice(data.data.totalCartPrice)
        setproudact(data.data.products)
        } catch {
            // Handle error silently
        }
    }
    async function clyrcartd(){
        try {
            await clear()
            setNumOfCart(0)
        setTotalCartPrice(0)
        setproudact([])
        } catch {
            // Handle error silently
        }
    }



    async function getusrcart(){
        setislodaing(true)
        try{

        const data:cart =await gatusercartaction()
        setNumOfCart(data.numOfCartItems)
        setTotalCartPrice(data.data.totalCartPrice)
        setproudact(data.data.products)

            setcartid(data.cartId)

        setislodaing(false)
        }
        catch{
            setislodaing(false)
        }
    }
    useEffect(function(){
        getusrcart()
    },[])

  return (
    <cartContext.Provider value={{
        islodaing,
        numOfCart,
        totalCartPrice,
        proudact,
        addprodacttocart,
        rymovitam,
        updatitam,
        clyrcartd,
        cartId

    }}>
        {children}
    </cartContext.Provider>
  )
}

export default ContaxtProvaydar