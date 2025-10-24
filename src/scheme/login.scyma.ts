import * as z from "zod";


export const logane =z.object({
    email:z.email("email in valid"),
    password:z.string().min(6,"min length 6").max(20,"max lenth 20"),
})

export type LoganType=z.infer<typeof logane>