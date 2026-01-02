import Herosection from "../components/herosection"
import HomeSearch from "../components/homesearch"
import MostPicked from "../components/mostpicked"
import Navbar from "../components/navbar"
import { Hotel } from "@prisma/client";
import Popular from "../components/popular";
import Footer from "../components/footer";
import { Suspense } from "react";
import ImageSkeleton from "../ui/skeletons/imageskeleton";
import FourImageSkeleton from "../ui/skeletons/fourimgskeleton";
import MobileSidebar from "../components/mobilesidebar";
interface allhotels {
    hotels : Hotel[]
}


async function getHotels() {
    try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/home`)
    return res.json()
 } catch (error) {
        console.error(error,"error getting hotels")
    }
 }

export default async function Homepage(){
    const hotels =  await getHotels();
    const sidehotels = hotels.slice(1,5)
if (!hotels) {
    return <p>No hotels found</p>
}
    return(
        
        <div className="w-full flex flex-col items-center ">
           
        <Navbar/>
        
        <div className="w-full max-w-[1440px]">
        <Herosection/>
        <Suspense fallback={ImageSkeleton()}>
        <MostPicked hotels={hotels} head="Most Picked"/>
        </Suspense>
        <Suspense fallback={FourImageSkeleton()}>
            <div className="w-full lg:py-[100px]">
            <Popular hotels={sidehotels} />

            </div>
        </Suspense>
        </div>
        
        <Footer/>
        </div>
    )
}