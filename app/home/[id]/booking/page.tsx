import { Hotel } from "@prisma/client";

import Image from "next/image";
import Booking from "@/app/components/booking";

async function getSingleHotel(id:string) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/home/${id}`)
    return res.json()
}

export default async function BookingPage({params}:{params:Promise<{id:string}>}) {
   const {id} = await params;
   const hotel = await getSingleHotel(id);
    return (
        <div className="w-full flex flex-col font-poppins items-center">
            <Booking {...hotel}/>
        </div>
    )
}