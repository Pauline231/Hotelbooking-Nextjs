'use client';
import Image from "next/image";
import { LucideChevronDown } from "lucide-react";

export default function HomeSearch(){
    return(
        <div className="py-[125px] px-[148px]">
            <div className="bg-[#eaf1ff] rounded-[42px] flex flex-row space-x-[90px] py-8 px-21">
                <div className="flex flex-row space-x-15 ">
                <div className="rounded-xl w-fit flex flex-row shadow-md items-center space-x-5 pt-[17px] pb-[19px] pl-[21px] pr-[22px] bg-white">
                <Image src='/icons/calendar.svg' width={24} height={24} alt="calendar"/>
                <p className="text-primary font-inter font-semibold tex-[16px]">Check Available</p>
                </div>
                 <div className="rounded-xl w-fit flex flex-row shadow-md items-center space-x-3 pt-[17px] pb-[19px] pl-[21px] pr-[22px] bg-white">
                <Image src='/icons/user.svg' width={18} height={24} alt="calendar"/>
                <p className="text-primary font-inter font-semibold tex-[16px]">Person <span className="pl-7">2</span></p>
                <LucideChevronDown className="w-7 h-7 text-primary"/>
                </div>
                 <div className="rounded-xl w-fit flex flex-row shadow-md items-center space-x-5 pt-[17px] pb-[19px] pl-[21px] pr-[22px] bg-white">
                <Image src='/icons/location.svg' width={24} height={24} alt="calendar"/>
                <p className="text-primary font-inter font-semibold tex-[16px]">Select Location</p>
                </div>
                </div>
                <button className="px-8 py-[15px] bg-third rounded-xl font-semibold font-inter text-[20px] text-white">Search</button>
         

            </div>
            

        </div>
    )

}