import singlprodact from '@/apis/sainglprodact'
import Image from 'next/image'

import React from 'react'
import Addbtncart from './../../_componant/addbtncart/Addbtncart';

const ProductDetails = async({params} :{params:{id:string}}) => {
  const {id}= await params
  const {data} =await singlprodact(id)
  console.log(data)
  return (
    <div className='w-full px-5 md:w-[80%] md:px-0 mx-auto my-10 flex items-center flex-col md:flex-row'>
      <div className=' w-full md:w-1/3'>
        <Image width={500} height={500} src={data.imageCover} className='w-full' alt="" />
      </div>
      <div className=' w-full md:w-2/3 m-10 md:m-0 p-10'>
        <h2 className=' text-2xl text-green-500 font-bold line-clamp-1'>{data.title}</h2>
        <p className="my-5">{data.description}</p>
        <p className="my-5">{data.category.name}</p>
            <div className="w-full flex justify-between">
              <p>{data.price}EGP</p>
              <p>{data.ratingsAverage}<i className="fa-solid fa-star text-yellow-400"></i></p>
            </div>
        <Addbtncart id={data.id}/>
      </div>

    </div>
  )
}

export default ProductDetails