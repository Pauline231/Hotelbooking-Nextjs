import Footer from "@/app/components/footer";
import Navbar from "@/app/components/navbar";
import Popular from "@/app/components/popular";
import { Hotel } from "@/app/types/hotel";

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

export default async function Hotelspage(){
    const hotels =  await getHotels();
if (!hotels) {
    return <p>No hotels found</p>
}
    return (
        <section className="w-full flex flex-col items-center ">
            <Navbar/>
           
            <div className="font-poppins max-w-[1440px] w-full">
                <Popular hotels={hotels} head={"All hotels"} pt="140" />

            </div>
            <Footer/>
        </section>
    )
}