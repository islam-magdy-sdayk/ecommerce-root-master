import gatallproudc from "@/apis/allproudac";
import HomeCard from './_componant/homeCard/HomeCard';
import Mainslydr from "./_componant/mainslydar/Mainslydr";
import Catagryswipr from './_componant/catagryswipr/Catagryswipr';
import { Daum } from "../../type/type.t";



export default async function Home() {
  const data:Daum[]= await gatallproudc()

  return (
 <section className="px-5 md:px-0 my-10 w-full md:w-[80%] mx-auto">
  <Mainslydr/>
  <Catagryswipr/>
  <div className="flex flex-wrap">
        {data.map((pro:Daum,idx)=>(
            <HomeCard key={idx} pro={pro}/>
        ))}
  </div>
  </section>
  );
}
