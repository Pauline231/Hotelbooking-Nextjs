'use client'

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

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

type MsbProps ={
    open : boolean,
    onClose: ()=>void
}

export default function MobileSidebar(){
    const {data:session, status} = useSession();
    console.log(session)
    const [open, setOpen] = useState(false);
    const searchparams = useSearchParams();
    const params = new URLSearchParams(searchparams);
    const router = useRouter()
    useEffect(()=>{
        const show = searchparams.get('show');
    console.log(show)
    if(show=='yes'){
        setOpen(true)
    }else setOpen(false)
    },[searchparams])
    
    const pathname = usePathname();
    const handleClose = ()=>{
        params.set("show", "no");
        router.push(`?${params.toString()}`)
    }

     const handleLogout=()=>{
        signOut({
          callbackUrl:"/home"
        })
      }
    
    return (
        <> {open && <motion.aside
      initial={{ x: -40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.1, ease: "easeOut" }}
      className="fixed w-full md:hidden h-screen font-poppins  bg-blue-300 z-50 text-third p-6  flex-col space-y-6 shadow-xl"
    > 
    <div className="w-full space-y-5 flex flex-col items-center">
        <div className="w-full flex justify-end"><X onClick={handleClose} className="w-8 h-8"/></div>
        <div className="w-full text-center flex flex-col pt-12  space-y-5">
              {links.map((link)=>(
                  <Link key={link.title} href={link.href}><div className={clsx("text-[24px] text-primary",{
                    "text-third": link.href==pathname,
                    "text-white": link.href !==pathname
                  })}>{link.title}</div></Link>
                ))} 
        </div>
                    {!session &&<Link href={'/login'}><button className="pt-[5px] cursor-pointer pb-1.5 px-[26px] bg-third rounded-[7px] sm:hidden font-medium  lg:text-[20px] text-white">Login</button></Link>}
            {session &&<button onClick={handleLogout} className="pt-[5px] cursor-pointer pb-1.5 px-[26px] bg-third rounded-[7px] sm:hidden font-medium  lg:text-[20px] text-white">Log Out</button>}
             
      
    </div>
    
        
    </motion.aside>}  
    </>
      
    )
}