import Catagryswiprapi from '@/apis/Catagryswiprapi'
import React from 'react'
import Swiparcatgry from './../Swiparcatgry/Swiparcatgry';

const Catagryswipr =async () => {
   const data=await Catagryswiprapi()

console.log(data)
  return (
    <div>
        <Swiparcatgry catg={data}/>
    </div>
  )
}

export default Catagryswipr