'use client';

import { useSession } from "next-auth/react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { Cross, Crosshair, Menu, X } from "lucide-react";
import clsx from "clsx";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import MobileSidebar from "./mobilesidebar";
import { useState } from "react";

const links = [
  {
    href : "/home",
    title: "Home"
  },
  {
    href: "/home/hotels",
    title:"Hotels"
  },
  {
    href: "/home/profile",
    title: "Profile"
  }
]

export default function Navbar(){
 // const [showSB, setShowSB] = useState(true);
 const searchparams = useSearchParams();
const show = (searchparams.get("show"));
const router = useRouter();
 
 const params = new URLSearchParams(searchparams);
// console.log(params.get(show))

  const pathname = usePathname()
  const {data:session, status} = useSession();
  const handleLogout=()=>{
    signOut({
      callbackUrl:"/home"
    })
  }

  const handleClick =()=>{
  if(!show){
    params.set("show", 'yes')
  }else{
params.set("show", show==="no"?"yes":"no")
  }
  
    
    //console.log(params.get("show"))
    router.push(`?${params.toString()}`)
  }
  
    return (
      <div className="w-full flex flex-row py-5 justify-center font-poppins">
        
        <div className="w-full max-w-[1440px] min-[400px]:px-10 lg:px-[150px] px-5 flex flex-row justify-between ">
          
        <Link href={'/home'}><p className="text-[26px] text-third font-medium">Lanka<span className="text-primary">Stay.</span></p></Link>
        <div id='nav-right' className="flex flex-row space-x-[49px]">
            <div className=" flex-row hidden md:flex items-center space-x-6">
                
                {links.map((link)=>(
                  <Link key={link.title} href={link.href}><div className={clsx("text-[16px] text-primary",{
                    "text-third": link.href==pathname,
                    "text-black": link.href !==pathname
                  })}>{link.title}</div></Link>
                ))}
              {/* 
                <div className="text-[16px] text-primary">Rooms</div> 
                 <div className="text-[16px] text-primary">Contact</div>*/}
               
               
            </div>
           <div className="flex flex-row items-center space-x-2">
             {!session &&<Link href={'/login'}><button className="pt-[5px] cursor-pointer pb-1.5 px-[26px] bg-third rounded-[7px] font-medium max-sm:hidden lg:text-[20px] text-white">Login</button></Link>}
            {session &&<button onClick={handleLogout} className="pt-[5px] cursor-pointer pb-1.5 px-[26px] bg-third rounded-[7px] max-sm:hidden font-medium  lg:text-[20px] text-white">Log Out</button>}
             
            <Menu width={32} onClick={handleClick} height={32} className="block md:hidden text-third"/>
           </div>
         
        </div>
        </div>  
    
      </div>
    )
}