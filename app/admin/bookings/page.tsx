import { fetchAllUsers } from "@/app/actions/actions";
import AllBookings from "./_components/allbookings";
import { User } from "@/app/types/hotel";

async function getBookings() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/booking`);
    return res.json()
}

async function getHotels(){
   const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/home`);
   return res.json()
}



export default async function Bookings(){
    const bookings= await getBookings();
    const users = await fetchAllUsers();
    //console.log(users)
    const hotels = await getHotels()
     return(
        <div>

           {bookings &&<AllBookings bookings={bookings} users={users} hotels={hotels}/> }
        </div>
     )
}