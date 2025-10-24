import * as z from "zod";


export const ragest =z.object({
    name:z.string().min(3,"min length 3").max(20,"max lenth 20"),
    email:z.email("email in valid"),
    password:z.string().min(6,"min length 6").max(20,"max lenth 20"),
    rePassword:z.string().min(6,"min length 6").max(20,"max lenth 20"),
    phone:z.string().regex(/^01[0125][0-9]{8}$/,"is valid phone")
}).refine(function(object){
  if(object.rePassword===object.password){
    return true
  }return false
},{
  path:["rePassword"],
  error:"plays passowrd = re Passowrd"
})
export type RagastrType=z.infer<typeof ragest>