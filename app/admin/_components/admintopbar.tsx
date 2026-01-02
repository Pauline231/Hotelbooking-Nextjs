"use client";
import { usePathname } from "next/navigation";



export default function AdminTopBar(){

    const pathname = usePathname();
    console.log(pathname)
    const segments = pathname.split('/').filter(Boolean);
    console.log(segments)
    let head =""
    if (segments.length>1){
     head = segments[1].toLocaleUpperCase()

    }else { head = "Admin"}
    return(
        <div className="flex p-10 w-full top-0 sticky bg-white  flex-row  font-poppins">
               <p className="text-[32px] px-[120px] font-bold">{head}</p> 
        </div>

    )
}