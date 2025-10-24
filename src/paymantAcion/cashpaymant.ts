import { getmaytoken } from "@/utility/token";
import axios from "axios";



 export async function cashpaymantAcion( id:string ,values:object){
    const token =await getmaytoken()
    if(!token){
        throw Error("Login First")
    }
    const {data}=await axios.post(`https://ecommerce.routemisr.com/api/v1/orders/${id}`,values,{
        headers:{
            token:token as string
        }
    })
    return data
}