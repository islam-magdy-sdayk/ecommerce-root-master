"use client"

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cartContext } from '@/Contaxt/Contaxt'
import { cashpaymantAcion } from '@/paymantAcion/cashpaymant'
import React, { useContext, useRef,  } from 'react'

const Payment = () => {

  const {cartId}=useContext(cartContext)

  const details= useRef<HTMLInputElement>(null)
  const phone= useRef<HTMLInputElement>(null)
  const city= useRef<HTMLInputElement>(null)

  async function cashpaymant(){
    const values={
    shippingAddress:{
        details: details.current?.value,
        phone: phone.current?.value,
        city: city.current?.value}}
        
try {
  const data=await cashpaymantAcion(cartId,values)
  console.log(data);
  
} catch (error) {
  console.log(error);
}
  }

  return (
    <div className='w-full md:w-1/2 my-10 mx-auto px-5 md:px-0'>
      <h1 className='mb-10 text-center text-3xl font-bold'>Paymant</h1>
      <div>
        <label htmlFor="details">Details</label>
        <Input ref={details} type="text" id="details" className='mb-4'/>

        <label htmlFor="phone">Phone</label>
        <Input ref={phone} type="tel" id="phone" className='mb-4'/>

        <label htmlFor="City">City</label>
        <Input ref={city} type="tel" id="City" className='mb-4'/>

        <Button onClick={cashpaymant}>Cash Paymant</Button>
        <Button className='ms-7'>Online Paymant</Button>
      </div>
    </div>
  )
}

export default Payment