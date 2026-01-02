'use client';

import BookingListItem from '@/app/components/bookinglistitem';
import { User } from '@/app/types/hotel';
import {useSession} from 'next-auth/react'
import {useRouter} from 'next/navigation';
    

export default function ProfileDetail({user}:{user:User}){

   
   // const {data:session, status} = useSession();
    //console.log(session,"asdfghjgsdfghjhg");
    return (
      <div className='h-full md:h-[80vh]'>

    
        <div className=" grid grid-cols-1 py-10 w-full max-w-[1440px] lg:px-[150px] min-[400px]:px-10 px-5 min-[800px]:grid-cols-3 gap-6 mx-auto">
      
      {/* Profile Info */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex items-center  gap-4">
          <div className="h-12 w-12 rounded-full  bg-indigo-600 flex items-center justify-center text-white text-xl font-semibold">
            {user.name?.charAt(0).toUpperCase()}
          </div>

          <div className='max-w-[400px]'>
            <h2 className="text-lg font-semibold text-gray-900">
              {user.name}
            </h2>
            <p className="text-[14px] text-gray-500">{user.email}</p>
          </div>
        </div>



        <div className="mt-6 space-y-3 text-[12px]">
          <div className="flex space-x-1 justify-between">
            <span className="text-gray-500">User ID</span>
            <span className="font-medium text-gray-900"> {user.id.slice(0,5)}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Role</span>
            <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
              {user.role}
            </span>
          </div>
        </div>
      </div>

      {/* Bookings */}
      <div className="md:col-span-2 bg-white rounded-xl shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Bookings
        </h3>

        {user.bookings && user.bookings.length > 0 ? (
         
          <div className="space-y-4">
            {user.bookings.map((b) => (
              
              <div
                key={b.id}
                className="flex items-center justify-between rounded-lg"
              >
                  <BookingListItem booking={b}/>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[14px] text-gray-500">
            No bookings found.
          </p>
        )}
      </div>
    </div>
      </div>
     ) }