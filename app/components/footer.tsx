'use client';
import { useSession } from "next-auth/react";
import Link from "next/link"

export default function Footer(){
    const{data:session, status} = useSession()
    //console.log(session)
    const date = new Date(Date.now())

    return(
        <div className="pt-[50px] w-full flex flex-col items-center border-[#e5e5e5] border-t font-poppins space-y-[60px]">
            <div id="footer-top" className="w-full max-w-[1440px] max-sm:flex-col flex lg:px-[150px] px-10 flex-row justify-between space-y-8"> 
                <div id="footer-left" className="flex flex-col space-y-2"> 
                <p className="text-[26px] text-third font-medium">Lanka<span className="text-primary">Stay.</span></p>
                <p className="font-light text-[16px] max-w-[258px] text-secondary">We kaboom your beauty holiday instantly and memorable.</p>
                 </div>
            
                  <div id="footer-right" className="flex flex-col space-y-2"> 
                <p className="text-[18px] text-primary font-medium">{session?.user.role==="ADMIN"? "You are an admin":"Are you an admin?"}</p>
                {session?.user.role === "ADMIN"?<Link href={'/admin'}><button  className="pt-[5px] pb-1.5 px-[26px] bg-third rounded-[7px] font-medium  text-[14px] text-white">Go to Dashboard</button></Link> 
                :<Link href={'/login'}><button  className="pt-[5px] pb-1.5 px-[26px] bg-third rounded-[7px] font-medium  text-[14px] text-white">Log in here</button></Link> 
}
                 </div>

            </div>

            <div className="w-full bg-third text-center text-white max-sm:text-[10px]">Copyright {date.getFullYear()} • All rights reserved • Salman Faris</div>

        </div>
    )

}