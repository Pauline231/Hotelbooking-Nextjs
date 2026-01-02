

import prisma from "@/lib/prisma";
import { booking, Hotel } from "../types/hotel";
import { id } from "date-fns/locale";
import Image from "next/image";
import { useEffect, useState } from "react";

interface BookingList {
    bookings: booking[]
}



export default  function BookingListItem({booking}:{booking: booking}){
    const b = booking;
    const id = b.hotelId
  
    return(
         <div key={b.id}
                className="max-sm:flex-col flex items-center justify-between w-full rounded-lg border p-4"
              >
                <div className="w-full items-center">
                  <div className="font-medium max-sm:text-[12px] text-gray-900 space-y-1">
                    <div>{b.id}</div>

                    {b.hotel && <Image src={b.hotel.imagesSrc[0]} width={150} height={100} alt={b.hotel.name} className="rounded-xl"/>}
                    <p>Hotel : {b.hotel.name}</p>                 
                  </div>
              
                </div>
                <div className="text-right items-center w-full">
                  <p className="text-[12px] text-gray-500">Total</p>
                  <p className="font-semibold text-gray-900">
                    $ {b.price}
                  </p>
                   <p className="text-[12px] text-gray-500">
                    {new Date(b.startDate).toLocaleDateString()} →{" "}
                    {new Date(b.endDate).toLocaleDateString()}
                  </p> 
                </div>
              </div>
    )
}