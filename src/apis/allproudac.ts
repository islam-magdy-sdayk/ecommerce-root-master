export default async function gatallproudc(){

const response =await fetch("https://ecommerce.routemisr.com/api/v1/products")
const {data}= await response.json()

return data
}