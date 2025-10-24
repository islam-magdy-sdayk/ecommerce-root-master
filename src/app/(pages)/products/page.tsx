
import gatallproudc from "@/apis/allproudac";
import HomeCard from './../../_componant/homeCard/HomeCard';
import { Daum } from "../../../../type/type.t";

export default async function Products() {
  const data: Daum[] = await gatallproudc()

  return (
 <section className="px-5 md:px-0 my-10 w-full md:w-[80%] mx-auto">
  <div className="flex flex-wrap">
        {data.map((pro: Daum, idx: number) => (
            <HomeCard key={idx} pro={pro}/>
        ))}
  </div>
  </section>
  );
}