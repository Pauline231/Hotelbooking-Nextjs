'use client';

import Image from "next/image";
import { hotels } from "../ui/data";
import { Hotel } from "@prisma/client";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface allhotels {
    hotels : Hotel[]
    head: string
}
interface Pagepros{
    hotels: allhotels,
    head: string
}



export default function MostPicked({hotels,head}: allhotels){
    const sidehotels = hotels.slice(1,5);
    const router = useRouter();
    const handleSearch=(id:string)=>{
            router.push(`/home/${id}`)
    }
  
    return(
        <div className="flex flex-col lg:px-[150px] min-[400px]:px-10 px-5  font-poppins space-y-5">
            <span className="text-primary text-[24px]  font-medium">{head}</span>
        
            <div className="flex flex-col md:flex-row h-full gap-[29px]">
             
           {/* <div id="mostpickedleft"  onClick={()=>handleSearch(hotels[0].id)} className="flex max-md:hidden hover:cursor-pointer relative h-auto">
                <Image src={hotels[0].imagesSrc[0]} width={361} height={460} className="rounded-2xl object-cover h-full" alt={hotels[0].name} />
                 <div className="absolute m-0 w-full h-full bg-[#00000060] rounded-2xl"> </div>
                 <div className="absolute right-0 flex justify-center items-center bg-third rounded-tr-3xl text-white rounded-bl-3xl w-[180px] h-10 text-[16px] font-medium">{hotels[0].costpernight}<span className="font-light"> per night</span></div>
                  <div className="absolute pb-6 bottom-0 z-10  px-6 flex flex-col text-white text-[20px]">
                                <span className="">{hotels[0].name}</span>
                                <span className="font-light">{hotels[0].address}</span>
                            </div>
                </div>  */}
                 <div id="mostpickedleft"  onClick={()=>handleSearch(hotels[0].id)} className="flex md:w-[361px] w-full lg:w-[361px] max-md:h-[215px] hover:cursor-pointer relative h-[460px]">
                <Image src={hotels[0].imagesSrc[0]} fill  className="rounded-2xl object-cover" alt={hotels[0].name} />
                 <div className="absolute m-0 w-full h-full bg-[#00000060] rounded-2xl"> </div>
                 <div className="absolute right-0 flex justify-center items-center bg-third rounded-tr-3xl text-white rounded-bl-3xl w-[180px] h-10 text-[16px] font-medium">{hotels[0].costpernight}<span className="font-light"> per night</span></div>
                  <div className="absolute pb-6 bottom-0 z-10  px-6 flex flex-col text-white text-[20px]">
                                <span className="">{hotels[0].name}</span>
                                <span className="font-light">{hotels[0].address}</span>
                            </div>
                </div> 

                <div id="mostpickedright" className="grid min-[540px]:grid-cols-2 grid-cols-1 gap-[26px] w-full max-w-[751px] relative">
                    {sidehotels.map((hotel)=>(
                        <div key={hotel.id} onClick={()=>handleSearch(hotel.id)} className="flex h-full w-full max-lg:aspect-[1.67]  relative hover:cursor-pointer">
                            
                             <Image src={hotel.imagesSrc[0]}  alt={hotel.name} fill  className="rounded-2xl  flex  object-cover"/>

                            <div className="absolute m-0 w-full h-full bg-[#00000060] rounded-3xl"> </div>
                            <div className="absolute right-0 mr-0 flex justify-center items-center text-white bg-third rounded-tr-2xl rounded-bl-3xl w-[180px] h-10 text-[16px] font-medium">{hotel.costpernight} <span className="font-light">per night</span></div>

                            <div className="absolute pb-6 bottom-0 z-10  px-6 flex flex-col text-white min-[1200px]:text-[20px]">
                                <span className="">{hotel.name}</span>
                                <span className="font-light">{hotel.address}</span>
                            </div>
                        </div>   
                    ))}
                </div>
            </div>
               
        </div>
    
    )
}