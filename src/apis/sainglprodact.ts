export default async function singlprodact(id:string){
    const raspons =await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
    const data= await raspons.json()
    return data
}