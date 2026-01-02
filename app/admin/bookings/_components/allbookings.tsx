'use client';
import { booking, Hotel, User } from "@/app/types/hotel"
import Image from "next/image";
import { useState } from "react";
import BookingDetail from "./bookingDetail";

interface bookingProps {
    bookings: booking[];
    hotels?: Hotel[],
    users?: User[],
}

export default  function AllBookings({bookings, hotels, users}:bookingProps){
    const [selectedBooking, setSelectedBooking]= useState<booking | undefined>();
       const [show, setShow] = useState(false)

       const handleClick = (booking:booking)=>{
         setSelectedBooking(booking);
         setShow(true)
       
       }

       const handleNewbooking = ()=>{
        //alert('fhdsjfdhasj')
        setSelectedBooking(undefined);
        setShow(true);
       }

    return(
       <section className="w-full flex space-y-4 flex-col items-center">

        <div className="w-full max-w-[1200px] flex justify-end"><button onClick={()=>handleNewbooking()} className="px-4 py-2 text-white font-poppins bg-third rounded-xl">Create Booking</button></div>
       
  <table className="w-full max-w-[1200px]  table-fixed rounded-2xl ">
    <thead className=" bg-third text-white rounded-tl-2xl rounded-tr-2xl" >
      <tr className="">
        <th className="w-1/7 text-left p-2 rounded-tl-xl px-4">Booking Id</th>
        <th className="w-1/5 text-left p-2">User email</th>
        <th className="w-1/4 text-left p-2">Hotel</th>
        <th className="w-1/7 text-left p-2">Total Price</th>
        <th className="w-1/4 text-left rounded-tr-xl p-2 px-4"> Date</th>
       
      </tr>
    </thead>

    <tbody>
      {bookings && bookings.map((booking) => (
        <tr onClick={()=>handleClick(booking)} key={booking.id} className="border-t">
          <td className="p-2 px-2">{booking.id.slice(0,5)}</td>
          <td className="p-2">{booking.user.email}</td>
          <td className="p-2 flex space-x-3 items-center space-y-2">
            <Image
             src={booking.hotel.imagesSrc[0]}
              alt={booking.hotel.name}
              width={120}
              height={80}
              className="object-cover rounded"
            />
            <p>{booking.hotel.name}</p>
          </td>
          <td className="p-2 whitespace-normal">${booking.price}</td>
          <td className="p-2">{new Date(booking.startDate).toDateString()} - {new Date(booking.endDate).toDateString()}</td>
        </tr>
      ))}
    </tbody>
  </table>
  <BookingDetail users={users} show={show} setShow={()=>setShow(!show)} hotels={hotels} booking={selectedBooking}/>
</section>
    )
}