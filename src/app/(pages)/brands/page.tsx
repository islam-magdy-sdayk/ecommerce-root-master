
import barndabi from "@/apis/barndabi";
import Barndcart from "@/app/_componant/barndcart/barndcart";
import { Brand } from "../../../../type/type.t";

export default async function prand() {
  
  const data: Brand[] = await barndabi()
  return (
 <section className="px-5 md:px-0 my-10 w-full md:w-[80%] mx-auto">
  <h1 className="text-green-500 font-bold text-4xl text-center">All Brands</h1>
  <div className="flex flex-wrap">
        {data.map((pro: Brand, idx: number) => (
            <Barndcart key={idx} pro={pro}/>
        ))}
  </div>
  </section>
  );
}