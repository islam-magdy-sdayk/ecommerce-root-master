"use client"
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import Image from 'next/image';
import { Category} from '../../../../type/type.t';



const Swiparcatgry = ({catg}:{catg:Category[]}) => {
  return (
<div>
            <Swiper
      spaceBetween={0}
      slidesPerView={5}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
    >
        {catg.map((catgr,idx:number)=> <SwiperSlide key={idx}>
        <Image width={500} height={500} src={catgr.image} alt="" className='h-[150px] object-cover w-full' />
        <p className=' text-center'>{catgr.name}</p>
      </SwiperSlide>)}
      ...
    </Swiper> 
</div>
  )
}

export default Swiparcatgry