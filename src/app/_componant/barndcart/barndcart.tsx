import React from 'react'
import { Card } from '@/components/ui/card';
import { CardContent } from '@/components/ui/card';
import { CardHeader } from '@/components/ui/card';
import Image from 'next/image';
import { Brand } from '../../../../type/type.t';




const Barndcart = ({pro}:{pro:Brand}) => {
  return (
    <div  className="w-full ms:w-1/2 md:w-1/3 lg:w-1/4  p-3">
      <div className="innar">
        <Card className="p-2">
          <CardHeader className="p-0">
            <Image width={500} height={500} src={pro.image} alt={pro.name} />
          </CardHeader>
          <CardContent className="pb-10">
            <p className=" text-green-500 font-bold text-4xl text-center">{pro.name}</p>
          </CardContent>
        </Card>
      </div> 
    </div>
  )
}

export default Barndcart