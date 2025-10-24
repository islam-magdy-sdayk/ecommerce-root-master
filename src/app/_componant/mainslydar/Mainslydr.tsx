"use client"
import React from 'react'
import imga1 from "./../../../../public/screens/slider/grocery-banner-2.jpeg"
import imga2 from "./../../../../public/screens/slider/grocery-banner.png"

import imga3 from "./../../../../public/screens/slider/slider-2.jpeg"
import imga4 from "./../../../../public/screens/slider/slider-image-3.jpeg"
import imga5 from "./../../../../public/screens/slider/slider-image-2.jpeg"
import  Image from 'next/image';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

const Mainslydr = () => {
  return (
    <div className=' mb-10 flex'>
        <div className='w-2/3'>
    <Swiper
      spaceBetween={0}
      slidesPerView={1}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
    >
      <SwiperSlide>
        <Image className='h-[300px] object-cover' src={imga3} alt=''/>
      </SwiperSlide>
        <SwiperSlide>
        <Image className='h-[300px] object-cover' src={imga4} alt=''/>
      </SwiperSlide>
        <SwiperSlide>
        <Image className='h-[300px] object-cover' src={imga5} alt=''/>
      </SwiperSlide>
      ...
    </Swiper>        
        
        </div>
        <div className='w-1/3'>
        <Image className='h-[150px] object-cover' src={imga1} alt=''/>
        <Image className='h-[150px] object-cover' src={imga2} alt=''/>

        </div>
    </div>
  )
}

export default Mainslydr