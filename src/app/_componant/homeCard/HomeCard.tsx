import React from 'react'
import { Card } from '@/components/ui/card';
import { CardFooter } from '@/components/ui/card';
import { CardContent } from '@/components/ui/card';
import { CardHeader } from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { Daum } from '../../../../type/type.t';
import Addbtncart from '../addbtncart/Addbtncart';




const HomeCard = ({pro}:{pro:Daum}) => {
  return (
    <div  className="w-full ms:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 2xl:w-1/6 p-3">

                <div className="innar">
        <Card className="p-2">
                <Link href={`/prodactDatals/${pro.id}`}>
          <CardHeader className="p-0">
            <Image width={500} height={500} src={pro.imageCover} alt={pro.title} />
          </CardHeader>
          <CardContent className="p-0">
            <p className=" text-green-500 font-bold">{pro.category.name}</p>
            <p className=" line-clamp-1">{pro.title}</p>
          </CardContent>
          <CardFooter className="p-0">
            <div className="w-full flex justify-between">
              <p>{pro.price}EGP</p>
              <p>{pro.ratingsAverage}<i className="fa-solid fa-star text-yellow-400"></i></p>
            </div>
          </CardFooter>
          </Link>
          
          <Addbtncart id={pro.id}/>
        </Card>
      </div> 
      
    </div>
  )
}

export default HomeCard