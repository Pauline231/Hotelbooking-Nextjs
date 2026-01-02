'use client';

import Image from "next/image";
import { hotels } from "../ui/data";
import { Hotel } from "@prisma/client";
import { useRouter } from "next/navigation";

interface allhotels {
    hotels : Hotel[],
    head?: string,
    pt?: string,
    pb?:string
}



export default function ({hotels, head, pt, pb}: allhotels){
   // const sidehotels = hotels.slice(1,5);
   //console.log(pt, pb)
    const router = useRouter()
    const handleClick = (id:string)=>{
        router.push(`/home/${id}`);
    }
  
    return(
        <div className={`flex flex-col pt-10 pb-10 lg:px-[150px] min-[400px]:px-10 px-5 font-poppins space-y-5`}>
            <span className="text-primary lg:text-[24px] font-medium">{head}</span>
            <div className="flex flex-row h-full gap-[29px]">

                <div id="mostpickedright" className="grid grid-cols-1 sm:grid-cols-2 w-full md:grid-cols-3 lg:grid-cols-4 gap-[26px] relative">
                    {hotels.map((hotel)=>(
                        <div onClick={()=>handleClick(hotel.id)} key={hotel.id} className="flex  hover:cursor-pointer flex-col space-y-4">
                        <div className="flex flex-col relative">

                             <Image src={hotel.imagesSrc[0]} width={361} height={215} alt={hotel.name} className="rounded-2xl h-[215px] flex max-sm:hidden"/>
                             <div className="sm:hidden w-full h-[215px]"><Image src={hotel.imagesSrc[0]} fill alt={hotel.name} className="rounded-2xl "/></div>
                                

                            <div className="absolute m-0 w-full h-full bg-[#00000060] rounded-3xl"> </div>
                            <p className="absolute right-0 mr-0 flex justify-center items-center bg-third rounded-tr-2xl text-white rounded-bl-3xl w-fit max-[1200px]:px-4 min-[1200px]:w-[180px] h-10 text-[14px] lg:text-[16px] font-medium">{`Popular `}<span className="font-light"> Choice</span></p>
                         
                        </div>   

                           <div className="flex flex-col text-primary text-[20px]">
                                <span className="">{hotel.name}</span>
                                <span className="font-light text-[15px] text-secondary">{hotel.address}</span>
                            </div>
                        
                        </div>
                        
                    ))}
                </div>
            </div>
               
        </div>
    
    )
}