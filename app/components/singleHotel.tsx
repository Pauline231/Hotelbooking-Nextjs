'use client';

import { Facility, FacilityNameType, Hotel } from "../types/hotel";
import Image from "next/image";
import { facilities, FACILITY_ICON_MAP } from "../ui/data";
import Link from "next/link";
import { useRouter } from "next/navigation";


export default function SingleHotel(hotel:Hotel){
    const router = useRouter()
    const handleClick=()=>{
        router.push(`/home/${hotel.id}/booking`)
    }
    const hotelFacilities = hotel.facilities
    const  geticonSrc = (type:FacilityNameType)=>{
       //const nowfacility = facility.type 
      return FACILITY_ICON_MAP[type] ?? "/file.svg";
    }
    return(
        <div className="flex flex-col w-full  font-poppins">
            <div className="flex flex-col space-y-4  relative md:py-[50px] lg:px-[150px] min-[400]:px-10  px-5 md:flex-row w-full  justify-between">
                <div id="single-header" className="flex space-x-2 flex-row items-center max-md:text-[12px] text-primary">
                <Link href={`/home`} ><span className="hover:cursor-pointer">Home</span></Link> <span>/</span> <span className="font-medium lg:text-[18px] text-primary">{hotel.name}</span>
            </div>
            <div className="flex flex-col  items-center text-primary font-bold md:text-[18px] lg:text-[36px]">
                                <span className="hover:cursor-pointer">{hotel.name}</span>
                                <span className="font-light text-[18px] text-secondary">{hotel.address}</span>
                </div>
                <div className="w-[100px]">

                </div>
            </div>

            <div className="flex max-sm:flex-col max-sm:space-y-2 flex-row lg:px-[150px] min-[400]:px-10 px-5">
                {hotel.imagesSrc.length===1&&
                <div className="aspect-[2.28] relative sm:w-[1140px]">
                    <Image
                src={hotel.imagesSrc[0]}
                fill
                alt={hotel.name}
                className="lg:rounded-[20px] rounded-xl object-cover"
                    />
                </div>
                
                }

                {hotel.imagesSrc.length>1&&
                <div className="w-full max-sm:aspect-[1.98] h-auto relative">
                 <Image
                src={hotel.imagesSrc[0]}
              fill
                alt={hotel.name}
                className="rounded-[20px] object-cover"
                    />
                </div>
               
                }
                {/* Only render right column if more than 1 image */}
                {hotel.imagesSrc.length > 1 && (
            
                <div className="flex flex-col space-y-2.5 sm:pl-2.5 w-full ">
                {hotel.imagesSrc[1] && (
                <div className="w-full relative aspect-[1.98]">
                  <Image
                src={hotel.imagesSrc[1]}
              fill
                alt={hotel.name}
                className="rounded-[20px] object-cover"
                    />
                </div>
              
                    )}

                {hotel.imagesSrc[2] && (
                    <div className=" relative  aspect-[1.98]">
                     <Image
                 src={hotel.imagesSrc[2]}
                    fill
                alt={hotel.name}
                className="rounded-[20px] object-cover"
                    />
                    </div>
               
                    )}
             </div>
                )}
            </div>

            <div id="description single" className="flex flex-col space-y-5 md:flex-row lg:px-[150px] min-[400px]:px-10 px-5 pt-[50px]  space-x-[53px]" >
                <div className="flex flex-col w-full max-w-[600px] space-y-2">
                    <span className="text-primary text-[20px] font-medium">About the place</span>
                    <div className="text-secondary font-light lg:text-[16px] text-[14px] leading-[170%]">
                    {hotel.description}
                    </div>
                </div>
                <div className="min-[1200px]:pl-[84px] h-fit space-y-8 min-[1200px]:pr-14 min-[1200px]:pb-[42px] min-[1200px]:pt-[27px]  p-5 min-[1200px]:w-full md:w-[400px]  flex flex-col justify-between  border-[#e5e5e5] border-2 rounded-[15px]">
                    <div className="space-y-2 max-md:flex max-md:flex-col max-md:items-center">
                    <span className="text-primary font-medium text-[14px] lg:text-[20px]">Start Booking</span>
                    <div className="text-[#1ABC9C] lg:text-[36px]  font-bold">{hotel.costpernight}<span className="text-secondary font-light">per Day</span></div>
                    </div>
                    <button onClick={handleClick} className="pt-[5px] pb-1.5 px-[26px] hover:cursor-pointer bg-third rounded-[7px] font-medium text-[14px] lg:text-[20px] text-white">Book Now!</button>
                </div>
            </div>
            
           {/* <div className="grid grid-cols-2 min-[400px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-8 pt-20 gap-4 space-y-4 lg:px-[150px] min-[400px]:px-10 px-5">
                {facilities.map((item)=>(
                    <div key={item.name} className="flex flex-col items-center space-y-2">
                    <Image src={item.img} width={38} height={38} alt={item.name}/>
                    <div className="text-secondary text-center text-[12px] lg:text-[16px] leading-[170%]"><span className="font-bold text-primary">{item.quantity}</span> {item.unit}</div>
                    </div>
                
                ))}

            </div> */}

             <div className="grid grid-cols-2 min-[400px]:grid-cols-3 sm:grid-cols-4 md:grid-cols-8 pt-20 gap-4 space-y-4 lg:px-[150px] min-[400px]:px-10 px-5">
                {hotelFacilities?.map((item)=>(
                    <div key={item.id} className="flex flex-col items-center space-y-2">
                    <Image src={geticonSrc(item.type)} width={38} height={38} alt='fhf'/>
                    <div className="text-secondary text-center text-[12px] lg:text-[16px] leading-[170%]"><span className="font-bold text-primary">{item.Quantity}</span> {item.type}</div>
                    </div>
                
                ))}

            </div>
            

        </div>
    )
}