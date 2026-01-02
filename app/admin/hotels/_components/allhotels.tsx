'use client';
import { Hotel } from "@/app/types/hotel"
import Image from "next/image";
import PUhotelDetail from "./PUhoteldetail";
import { useEffect, useState } from "react";

interface hotelProps {
    hotels: Hotel[];
}

export default  function AllHotels({hotels}:hotelProps){
 //console.log(hotels)
    const [selectedHotel, setSelectedHotel]= useState<Hotel | undefined>();
    //console.log(selectedHotel)
       const [show, setShow] = useState(false)

       const handleClick = (hotel:Hotel)=>{
         setSelectedHotel(hotel);
         setShow(true)
       
       }

       const handleNewhotel = ()=>{
        //alert('fhdsjfdhasj')
        setSelectedHotel(undefined);
        setShow(true);
       }
       useEffect(()=>{
         if (selectedHotel?.id) {
          const revalidatedHotel = hotels.find(hotel => hotel.id === selectedHotel.id)
          setSelectedHotel(revalidatedHotel)
         }
       },[hotels])

    return(
       <section className="w-full flex space-y-4 flex-col items-center">

        <div className="w-full max-w-[1200px] flex justify-end"><button onClick={()=>handleNewhotel()} className="px-4 py-2 text-white font-poppins bg-third rounded-xl">Create Hotel</button></div>
       
  <table className="w-full max-w-[1200px]  table-fixed rounded-2xl ">
    <thead className=" bg-third text-white rounded-tl-2xl rounded-tr-2xl" >
      <tr className="">
        <th className="w-1/4 text-left rounded-tl-xl p-2 px-4">Hotel Name</th>
        <th className="w-1/4 text-left p-2">Hotel Image</th>
        <th className="w-1/4 text-left p-2">Description</th>
        <th className="w-1/4 text-left rounded-tr-xl p-2">Location</th>
      </tr>
    </thead>


    <tbody>
      {hotels && hotels.map((hotel) => (
        <tr onClick={()=>handleClick(hotel)} key={hotel.id} className="border-t">
          <td className="p-2 px-2">{hotel.name}</td>
          <td className="p-2">
            <Image
              src={hotel.imagesSrc[0]}
              alt={hotel.name}
              width={120}
              height={80}
              className="object-cover rounded"
            />
          </td>
          <td className="p-2 px-4 whitespace-normal">{hotel.description.slice(0,140)}</td>
          <td className="p-2 px-4\\\">{hotel.address}</td>
        </tr>
      ))}
    </tbody>
  </table>
        <PUhotelDetail key={selectedHotel?.id} show={show} setShow={()=>setShow(!show)} hotel={selectedHotel}/>

</section>
    )
}