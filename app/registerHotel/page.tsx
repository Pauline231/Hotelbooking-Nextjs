import Image from "next/image"
import CreateHotelForm from "../components/createHotelform"

export default function CreateHotelPage(){
    return(
        <div className="flex w-full flex-row">
                    <div className=" bg-red-400 flex relative w-[800px] p-6">
                        <Image src="https://i.ibb.co/pBcDFL1H/image-5.jpg" fill alt="login" className="object-cover"/>
                    </div>
                    <div className="flex items-center justify-center w-full">
                     <CreateHotelForm/>
                    </div>
        
                </div>
    )
}