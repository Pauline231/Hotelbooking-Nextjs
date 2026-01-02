"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { startTransition } from "react";

export default function ErrorBoundary({error,reset}:{error:Error,reset:()=>void}){
    const router = useRouter();
    const reload=()=>{
        startTransition(()=>{
            router.refresh();
            reset();
        })
    }

    return(
       
            <div className="w-screen flex items-center justify-center font-poppins h-screen   bg-radial from-[#3dad8d] to-black to-90%">
        <div className="flex flex-col">
          <div className="w-full max-w-[500px] px-8 py-12 text-white flex flex-col  space-y-4 items-center bg-black rounded-xl">
        <span className="font-extrabold text-[62px] text-red-800">Error</span>
        <span className="font-bold text-red-600 text-[24px]">{error.name}</span>
        <span className="text-center text-red-500"> {error.message}</span>
            <Link href="/home"><button className="px-4 py-2 mt-5 bg-white text-[18px] text-black flex items-center hover:bg-[#3dad8d] hover:text-black  rounded-lg">Go Home</button></Link>
        {/*<button onClick={()=>reload()} className="px-4 py-2 mt-5 bg-[#3dad8d] text-[18px] text-black flex items-center hover:bg-black hover:text-white  rounded-lg">Try Again</button>*/}
        </div>
        

        </div>

    </div>
  
    )
}