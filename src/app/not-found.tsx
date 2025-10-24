import React from 'react'
import eror from "./../../public/screens/404.jpg"
import Image from 'next/image';
const ErrorPage = () => {
  return (
    <div className='w-full md:w-[80%] mx-auto'>
      <Image src={eror} alt=""/>
    </div>
  )
}

export default ErrorPage