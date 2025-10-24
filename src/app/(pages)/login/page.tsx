"use client"
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import {useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { logane, LoganType } from '@/scheme/login.scyma'
import {signIn} from 'next-auth/react'







const Login = () => {

const form =useForm<LoganType>({
  defaultValues:{
    email:"",
    password:""
},resolver:zodResolver(logane)
})

async function logan(values :LoganType){

// try{

// const {data}=await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin",values)
// console.log(data)
// toast.success(data.message,{
//   position:"top-center",
//   duration:3000
// })
// router.push("/")
// }catch(error){
//   console.log(error)
//   toast.error(error.response.data.message,{
//   position:"top-center",
//     duration:3000
// })
// }
const res=await signIn("credentials",{
  email:values.email,
  password:values.password,
  redirect:false,
  callbackUrl:"/"
})
if(res?.ok){
  toast.success("login success",{
    position:"top-center"
  })
  window.location.href=res.url || "/"
}else{
  toast.error(res?.error,{
    position:"top-center"
  })
}



}

  return (
    <div className=' mx-auto px-5 md:px-0 w-full md:w-1/2 my-3' >
      <h1 className=' text-3xl font-bold text-center'>Login</h1>
      <Form {...form} >
        <form onSubmit={form.handleSubmit(logan)} >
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
  <Button className='w-full mt-5 '>Login</Button>
        </form>
      </Form>



    </div>
  )
}

export default Login