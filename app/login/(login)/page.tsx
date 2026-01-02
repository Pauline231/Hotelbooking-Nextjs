import Image from "next/image";
import HotelLoginForm from "../../components/createHotelform";
import PuLogin from "./_components/pulogin";


export default function Login(){

    return(
        <div className="flex h-screen w-full flex-row">
            {/*<div className=" bg-red-400 flex relative w-[800px] p-6">
                <Image src="https://i.ibb.co/pBcDFL1H/image-5.jpg" fill alt="login" className="object-cover"/>
            </div> */}
            <div className="flex items-center justify-center w-full">
             <PuLogin/>
            </div>
           
        

        </div>
      
    )
}