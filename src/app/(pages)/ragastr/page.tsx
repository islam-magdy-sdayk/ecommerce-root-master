"use client"
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { RagastrType, ragest } from '@/scheme/scheme'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import {useForm } from 'react-hook-form'
import axios from 'axios';
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'






const Ragastr = () => {

const router = useRouter()

const form =useForm<RagastrType>({
  defaultValues:{
    name:"",
    email:"",
    password:"",
    rePassword:"",
    phone:""
},resolver:zodResolver(ragest)
})

async function regster(values :RagastrType){

try{

const {data}=await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup",values)
console.log(data)
toast.success(data.message,{
  position:"top-center",
  duration:3000
})
router.push("/login")
}catch(error: unknown){
  console.log(error)
  const errorMessage = error && typeof error === 'object' && 'response' in error 
    ? (error as { response?: { data?: { message?: string } } }).response?.data?.message 
    : "An error occurred";
  toast.error(errorMessage,{
  position:"top-center",
    duration:3000
})
}

}

  return (
    <div className=' mx-auto px-5 md:px-0 w-full md:w-1/2 my-3' >
      <h1 className=' text-3xl font-bold text-center'>Register</h1>
      <Form {...form} >
        <form onSubmit={form.handleSubmit(regster)}>
                  <FormField 
          control={form.control}
          name="name"
          render={({ field }) => (
          <FormItem>
          <FormLabel />Name<FormLabel/>
          <FormControl >
            <Input type='text'   {...field}/>
          </FormControl>
          <FormDescription />
          <FormMessage />
        </FormItem>
    )}
  />
                    <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
          <FormItem>
          <FormLabel />email<FormLabel/>
          <FormControl>
            <Input type='email'   {...field}/>
          </FormControl>
          <FormDescription />
          <FormMessage />
        </FormItem>
    )}
  />
                      <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
          <FormItem>
          <FormLabel />password<FormLabel/>
          <FormControl>
            <Input type='password'   {...field}/>
          </FormControl>
          <FormDescription />
          <FormMessage />
        </FormItem>
    )}
  />
                        <FormField
          control={form.control}
          name="rePassword"
          render={({ field }) => (
          <FormItem>
          <FormLabel />rePassword<FormLabel/>
          <FormControl>
            <Input type='password'   {...field}/>
          </FormControl>
          <FormDescription />
          <FormMessage />
        </FormItem>
    )}
  />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
          <FormItem>
          <FormLabel />phone<FormLabel/>
          <FormControl>
            <Input type='tel' {...field}/>
          </FormControl>
          <FormDescription />
          <FormMessage />
        </FormItem>
    )}
  />
  <Button className='w-full '>Registr All</Button>
        </form>
      </Form>



    </div>
  )
}

export default Ragastr