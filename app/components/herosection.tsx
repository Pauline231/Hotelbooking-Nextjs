"use client";
import Image from "next/image";
import heroimg from '../../public/images/heroimg.svg'
import Link from "next/link";

export default function Herosection(){
    return (
        <div className="flex flex-col md:flex-row space-y-10  py-[69px] min-[1200px]:space-x-[170px] space-x-10 lg:px-[150px] min-[400px]:px-10 px-5 font-poppins">
            <div id="hero-left" className="flex flex-col justify-between max-w-[424px] space-y-9 h-auto" >
                <div className="flex flex-col space-y-9">
                <div className="flex flex-col space-y-5">
                <p className="font-bold text-[24px] lg:text-[42px] text-primary">Forget Busy Work, Start Next Vacation</p>
                <p className="text-secondary  leading-0.17 font-light text-[16px]">We provide what you need to enjoy your holiday with family. Time to make another memorable moments.</p>
                </div>
                 <Link href={'/home/hotels'}><button className="pt-[5px] pb-1.5 px-[26px] bg-third w-[167px] cursor-pointer rounded-[7px] font-medium  text-[20px] text-white">Show More</button></Link>
                </div>
                <div className="flex flex-row space-x-[49px]">
                <div className="flex flex-col  space-y-2.5">
                    <Image src='/icons/herosection/hero1.svg' width={32} height={32} alt="users"/>
                    <p className="text-[16px] text-primary ">2500<span className="text-secondary"> Users</span></p>
                </div>
                <div className="flex flex-col  space-y-2.5">
                    <Image src='/icons/herosection/hero1.svg' width={32} height={32} alt="users"/>
                    <p className="text-[16px] text-primary ">200<span className="text-secondary"> treasure</span></p>
                </div>
                <div className="flex flex-col  space-y-2.5">
                    <Image src='/icons/herosection/hero1.svg' width={32} height={32} alt="users"/>
                    <p className="text-[16px] text-primary">100<span className="text-secondary"> cities</span></p>
                </div>
                </div>
            </div>
            <div className=" max-[1200px]:aspect-[1.24] max-w-[550px]  relative w-full">
            <Image src={heroimg} alt="hotelimg" fill className="object-contain"/>
            </div>
            
        </div>
    )
}