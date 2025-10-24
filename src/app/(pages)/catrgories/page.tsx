import CatgryCart from "@/app/_componant/catgrycart/catgrycart";
import Catagryswiprapi from "@/apis/Catagryswiprapi";
import { Category } from "../../../../type/type.t";

export default async function Products() {
  const data: Category[] = await Catagryswiprapi()

  return (
 <section className="px-5 md:px-0 my-10 w-full md:w-[80%] mx-auto">
  <div className="flex flex-wrap">
        {data.map((pro: Category, idx: number) => (
            <CatgryCart key={idx} pro={pro}/>
        ))}
  </div>
  </section>
  );
}