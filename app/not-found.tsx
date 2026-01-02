import Link from "next/link";

export default function Notfound(){

    return(
           <div className="w-screen flex items-center justify-center font-poppins h-screen   bg-radial from-[#000000] via-50% via-[#3dad8d] to-black to-90%">
       {/* <div className="flex flex-col">
          <div className="w-full max-w-[500px] px-8 py-12 text-white flex flex-col  space-y-4 items-center bg-black rounded-xl">
        <span className="font-extrabold text-[62px]">404</span>
        <span className="font-bold text-[24px]">PAGE NOT FOUND</span>
        <span className="text-center"> Sorry, we couldn’t find the page you’re looking for.</span>
            <Link href="/home"><button className="px-4 py-2 mt-5 bg-[#3dad8d] text-[18px] text-black flex items-center hover:bg-black hover:text-white  rounded-lg">Go Home</button></Link>
        </div>
        

        </div>*/}
        <div className="bg-black w-[70vw] h-[70vh] flex flex-row">
            <div className="w-[200px] bg-amber-100 h-full">
                
            </div>
            
        </div>

    </div>
 

   
    )
}