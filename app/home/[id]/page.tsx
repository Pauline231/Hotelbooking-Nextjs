import Footer from "@/app/components/footer"
import Navbar from "@/app/components/navbar"
import Popular from "@/app/components/popular"
import SingleHotel from "@/app/components/singleHotel"
import FourImageSkeleton from "@/app/ui/skeletons/fourimgskeleton"
import SingleImageSkeleton from "@/app/ui/skeletons/singleImageskeleton"
import { Hotel } from "@prisma/client"
import { NextResponse } from "next/server"
import { Suspense } from "react"


type PageProps ={
    params: {
        id: string
    }
}

async function getSingleHotel(id:string) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/home/${id}`)
    return res.json()
}
async function getHotels() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/home`)
    return res.json()
}

export default async function SingleHotelPage({params}:{params:Promise<{id: string}>}) {
    const {id} = await params;
    const singleHotel:Hotel = await getSingleHotel(id);
    const hotels:Hotel[] = await getHotels()
    var remainHotels = hotels.filter((hotel)=>hotel.id !== id)
    remainHotels=remainHotels.slice(1,5)
    //console.log(singleHotel)
    return (
        <div className="w-full flex flex-col items-center">

       
        <div className="w-full flex flex-col items-center">
            <Navbar/>
            <div className="w-full max-w-[1440px]">
 <Suspense fallback={SingleImageSkeleton()}>
            <SingleHotel {...singleHotel}/>
            </Suspense>
            <Suspense fallback={FourImageSkeleton()}>
            <Popular hotels={remainHotels} pt="91" pb="91" head="Treasure to Choose"/>
            </Suspense>
            </div>
           
            <Footer/>
            
        </div>
         </div>

    )
    
}