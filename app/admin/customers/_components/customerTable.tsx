'use client';
import { booking, Hotel, User } from "@/app/types/hotel"
import Image from "next/image";
import { useState } from "react";

interface customerProps {
    users: User[],
}

export default  function AllUsers({ users}:customerProps){
    ///const [selectedBooking, setSelectedBooking]= useState<booking | undefined>();
       const [show, setShow] = useState(false)

      {/* const handleClick = (booking:booking)=>{
         setSelectedBooking(booking);
         setShow(true)
       
       }

       const handleNewbooking = ()=>{
        //alert('fhdsjfdhasj')
        setSelectedBooking(undefined);
        setShow(true);
       } */}

    return(
       <section className="w-full flex space-y-4 flex-col items-center">

{/*        <div className="w-full max-w-[1200px] flex justify-end"><button  className="px-4 py-2 text-white font-poppins bg-third rounded-xl">Create Booking</button></div>
 */}
       
  <table className="w-full max-w-[1200px] table-fixed rounded-2xl ">
    <thead className=" bg-third text-white rounded-tl-2xl rounded-tr-2xl" >
      <tr className="">
        <th className="w-1/7 text-left p-2 px-4 rounded-tl-xl">User Id</th>
        <th className="w-1/5 text-left p-2">User email</th>
        <th className="w-1/6 text-left p-2">Username</th>
        <th className="w-1/7 text-left p-2">Country</th>
        <th className="w-1/5 text-left p-2"> Phone number</th>
        <th className="w-1/5 text-left p-2 rounded-tr-xl px-4">Role</th>
       
      </tr>
    </thead>

    <tbody>
      {users.map((user) => (
        <tr key={user.id} className="border-t">
          <td className="p-2 px-4 ">{user.id.slice(0,5)}</td>
          <td className="p-2">{user.email}</td>
          <td className="p-2 flex space-x-3 items-center space-y-2">
           
            <p>{user.name}</p>
          </td>
          <td className="p-2 whitespace-normal">{user.country}</td>
           <td className="p-2 whitespace-normal">{user.phoneNumber}</td>
           <td className="p-2 whitespace-normal">{user.role}</td>
           
        </tr>
      ))}
    </tbody>
  </table>

</section>
    )
}