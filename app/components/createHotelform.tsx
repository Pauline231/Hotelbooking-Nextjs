'use client';

import { useState } from "react";
import { Eye, EyeClosed } from "lucide-react";
import ModalPU from "../ui/Pu";

export default function CreateHotelForm(){
    const [show, setShow] = useState(false)
    return(
      
        <div className="flex flex-row font-poppins w-full">
  
             <div id='hotelloginleft' className="h-full  flex flex-col justify-center items-center w-full space-y-[26px] ">
                 <p className="text-[24px] text-primary font-medium">Register Your Hotel</p>
                 <div className="flex flex-col w-full max-w-[60%] space-y-[26px]">
                    <div className="flex flex-col gap-1">
                        <label htmlFor="hotelname" className="text-[16px] text-primary">Hotel Name</label>
                        <input name="hotelname" className="border-2 focus:outline-none border-secondary text-primary placeholder-secondary text-[16px] rounded-[10px] px-6 py-2" placeholder="Full Name"></input>
                    </div>
                      <div className="flex flex-col gap-1">
                        <label htmlFor="regis" className="text-[16px] text-primary">Registration No</label>
                        <input name="regis" className="border-2 focus:outline-none border-secondary text-primary placeholder-secondary text-[16px] rounded-[10px] px-6 py-2" placeholder="PVT(Ltd)"></input>
                    </div>
                      <div className="flex flex-col gap-1">
                        <label htmlFor="address" className="text-[16px] text-primary">Address</label>
                        <input name="address" className="border-2 focus:outline-none border-secondary text-primary placeholder-secondary text-[16px] rounded-[10px] px-6 py-2" placeholder="Location"></input>
                    </div>
                      <div className="flex flex-col gap-1">
                        <label htmlFor="img" className="text-[16px] text-primary">Upload Images</label>
                        <input name="img" className="border-2 focus:outline-none border-secondary text-primary placeholder-secondary text-[16px] rounded-[10px] px-6 py-2" placeholder="Upload"></input>
                    </div>
                      <div className="flex flex-col gap-1">
                        <label htmlFor="docs" className="text-[16px] text-primary">Upload Documents</label>
                        <input name="docs" type="file" className="border-2 focus:outline-none border-secondary text-primary placeholder-secondary text-[16px] rounded-[10px] px-6 py-2" placeholder="Upload"></input>
                    </div>
                      <div className="flex flex-col gap-1">
                        <label htmlFor="facility" className="text-[16px] text-primary">Facilities</label>
                        <input name="facility" className="border-2 focus:outline-none border-secondary text-primary placeholder-secondary text-[16px] rounded-[10px] px-6 py-2" placeholder="Describe"></input>
                    </div>
                      <div className="flex flex-col pt-[38px] space-y-3 items-center ">
                      <button className="py-[17.5px] bg-third w-full rounded-[7px] font-medium  text-[16px] text-white">Register</button>
                      <span className="underline text-primary  text-2xl">Login</span>
                    </div>

                 </div>
            </div>
            
        </div>
    )
}