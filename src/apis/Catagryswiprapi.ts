export default async function Catagryswiprapi(){
const raspons = await fetch("https://ecommerce.routemisr.com/api/v1/categories")
const { data }= await raspons.json()
return data
}