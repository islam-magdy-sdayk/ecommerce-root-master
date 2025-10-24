"use client"

import React, { useContext } from 'react'
import logo from "./../../../../public/screens/freshcart-logo.svg"
import Link from 'next/link';
import Image  from 'next/image';
import { signOut, useSession } from 'next-auth/react';
import { cartContext } from '@/Contaxt/Contaxt';


const Navbar = () => {

   const {data:session,status} = useSession()
  const {numOfCart}= useContext(cartContext)
   
  return (
    <div className=' bg-slate-100 p-5'>
        <div className='w-full md:w-[80%] mx-auto'>
            <ul className=' flex flex-col md:flex-row  justify-between'>


                <ul>
                    {status==="authenticated"&&<>
                    <li>
                        <Link href="/">
                            <Image src={logo} alt='logo'/>       
                        </Link>
                    </li>
                    </>}
                    {status==="loading"&&<><h1>loading</h1></>}
                    {status==="unauthenticated"&&<><Image src={logo} alt='logo'/></>  }
                </ul>
                <ul className='flex flex-col text-center md:flex-row gap-4'>
                    {status==="authenticated"&&<>
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/cart">Cart</Link></li>
                    <li><Link href="/wishlist">Wish list</Link></li>
                    <li><Link href="/products">products</Link></li>
                    <li><Link href="/catrgories">catrgories</Link></li>
                    <li><Link href="/brands">brands</Link></li>                    
                    </>}
                    {status==="unauthenticated"&&<></>}
                </ul>
                <ul className='flex flex-col text-center md:flex-row gap-4'>
                    <div className='bg-black p-2 text-white rounded-2xl'>{numOfCart}</div>
                    {status==="authenticated"&&<><li><Link href="/ragastr" onClick={()=>signOut({
                        callbackUrl:"/login"
                    })}>Log out</Link></li></>}
                    {status==="unauthenticated"&&<>
                    <li><Link href="/login">login</Link></li>
                    <li><Link href="/ragastr">ragastr</Link></li>
                    </>}

                    
                </ul>
                



            </ul>

        </div>
    </div>
  )
}

export default Navbar