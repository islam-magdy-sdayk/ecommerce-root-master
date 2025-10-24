"use client"

import { Button } from '@/components/ui/button'
import { cartContext } from '@/Contaxt/Contaxt'
import React, { useContext } from 'react'
import { Productcart } from '../../../../type/cart.type'
import Image from 'next/image'
import { toast } from 'sonner'
import  Link  from 'next/link';


const Cart = () => {

const {totalCartPrice,proudact,rymovitam,updatitam,clyrcartd} =useContext(cartContext)
  async function remov(id:string){
    const data=await rymovitam(id)
        if(data?.status==="success"){
        toast.success("success to remov prodact",{
            position:"top-center"
        })
    }else {
                toast.error("faild to rymov this prodact to card",{
            position:"top-center"
        })
    }
    
  }
  
  return (
    <div className='w-full md:w-[80%] mx-auto my-10 px-5 md:px-0 bg-slate-200'>
        <div className=' p-5'>
          <h1 className='text-2xl font-bold'>Shop Cart:</h1>
          <p className='my-3 text-green-500 font-mono'>Total Price:{totalCartPrice}EGP</p>
          <Button className='mb-10' onClick={clyrcartd}>Clear Cart</Button>
          <Button className='mb-10 ms-5' onClick={clyrcartd}>
            <Link href={"/paymant"}>Paymant</Link>
          </Button>
          <div className=''>
            {proudact.map(function(pro:Productcart,idx:number){return(
              <div key={idx} className='flex items-center justify-between py-3 border-b-[1px] border-green-800'>
                <div className='flex items-center gap-10'>
                  <div>
                    <Image alt="" src={pro.product.imageCover} height={200} width={200}/>
                  </div>
                  <div>
                    <h1>{pro.product.title}</h1>
                    <p className='my-3 text-green-500'>Praice:{pro.price}</p>
                    <Button className='mb-10'onClick={()=>remov(pro.product.id)}>Rremove</Button>
                  </div>
                </div>
                <div className='flex items-center gap-3'>
                  <Button onClick={()=>updatitam(pro.product.id,pro.count+1)}>+</Button>
                  <p>{pro.count}</p>
                  <Button onClick={()=>updatitam(pro.product.id,pro.count-1)}>-</Button>
                </div>
              </div>
            )})}
          </div>
        </div>
    </div>
  )
}

export default Cart