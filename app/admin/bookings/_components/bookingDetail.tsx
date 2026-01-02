'use client';
import { booking, Hotel, User } from "@/app/types/hotel";
import ModalPU from "@/app/ui/Pu";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, BookingFormValues } from "@/app/ui/schema";
import { useEffect } from "react";
import { DateRangePicker } from "@/app/components/dateRangePicker";
import { DateRange } from "react-day-picker";
import { useState } from "react";
import { createBooking, deleteBooking } from "@/app/actions/actions";
import { useMemo } from "react";
import { useRouter } from "next/navigation";

type bookingProps ={
    hotels?: Hotel[],
    users?: User[],
    booking?:booking,
    show:boolean,
    setShow:()=>void
}



export default function BookingDetail({booking, show, setShow,hotels, users}:bookingProps){

    const router = useRouter()
    const isEdit = Boolean(booking !== undefined)
    const [isProcessing, setIsProcessing] = useState(false)
    const [startDate, setStartDate] = useState<Date>();
    const [endDate, setEndDate] = useState<Date>();
    const [dateRange, setDateRange] = useState<DateRange| undefined>()
    const [cost, setCost] = useState('')
    const [stayTime, setStayTime] = useState('')
   

    

    const {register, reset,handleSubmit,watch,setValue ,formState:{errors, isSubmitting}} = useForm<BookingFormValues>({
        resolver: zodResolver(bookingSchema)
        
    })

    useEffect(()=>{
        if(booking !==undefined){
            reset({
                userId: booking.userId,
                hotelId: booking.hotelId,
                startDate: new Date(booking.startDate).toISOString().split("T")[0],
                endDate: new Date(booking.endDate).toISOString().split("T")[0],
                price: booking.price
            })
        }else{
            reset({
                userId:'',
                hotelId:'',
                startDate: '',
                endDate: '',
                price:''
            })
        }
    },[booking, reset, show]);
    const hotelId = watch("hotelId")
     const selectedHotel = hotels?.find((hotel)=>hotel.id == hotelId)


    const onSubmit =  (data: BookingFormValues) => {
    
        //alert("ia mhere")
        if(!startDate||!endDate){
            alert("Select Dates")
        }
   createBooking({
    userId: data.userId,
    hotelId: data.hotelId,
    startDate,
    endDate,
    price: data.price
  })
  setIsProcessing(false)
  setShow()
  router.refresh()
  
  // POST or PUT request
};

 function getDateRangeInterval(range: { from?: Date; to?: Date }) {
     if (!range.from || !range.to) return 0;

            const oneDay = 1000 * 60 * 60 * 24;

            // Normalize dates to avoid timezone issues
            const from = new Date(range.from.setHours(0, 0, 0, 0));
            const to = new Date(range.to.setHours(23, 59, 59, 999));
            
            setStartDate(from);
            setValue("startDate",String(from))
            setValue("endDate", String(to))
            setEndDate(to);
        
            return Math.round((to.getTime() - from.getTime()) / oneDay);
                }

const handleChange =(range:DateRange | undefined)=>{
        setDateRange(range);
       // console.log(dateRange)
        const interval = getDateRangeInterval({from:range?.from, to:range?.to});
        setStayTime(String(interval))   
          // 
       // console.log(interval)
       // console.log(selectedHotel)
        const cost = Number(selectedHotel?.costpernight) * interval;
        
       // console.log(cost)
        setValue("price",String(cost));
    }

const handleDelete=async()=>{
    if (!booking){
        return
    }
    const bookingId = booking.id
   await deleteBooking(bookingId)
   setShow();
   router.refresh();
}

//console.log(isSubmitting)


    return(
        <ModalPU open={show} onClose={setShow}>
          <form onSubmit={handleSubmit(onSubmit)} className="bg-white font-poppins w-full rounded-2xl p-6 space-y-6">

            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold">{isEdit?"Edit Booking": "Create Booking"}</h2>
                <button type="button" onClick={setShow}>x</button>
            </div>

            <div>
                <label className="text-sm font-medium">User</label>
                <select {...register("userId")} className="w-full border rounded-lg px-3 py-2"> 
                    <option value="">Select User</option>
                    {users && users.map((user)=>(
                        <option key={user.id} value={user.id} >{user.email} </option>
                    ))}
                </select>
                {errors.userId && <p className="text-red-500 text-xs">{errors.userId.message}</p>}
            </div>
             <div>
                <label className="text-sm font-medium">Hotel</label>
                <select {...register("hotelId") } className="w-full border rounded-lg px-3 py-2"> 
                    <option value="">Select Hotel</option>
                    {hotels && hotels.map((hotel)=>(
                        <option key={hotel.id}   value={hotel.id}>{hotel.name} ${hotel.costpernight} </option>
                    ))}
                </select>
                {errors.hotelId && <p className="text-red-500 text-xs">{errors.hotelId.message}</p>}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                {booking == undefined && <div>
                    <label>Date</label>
                    <DateRangePicker onChange={handleChange}/>
                    {isSubmitting && !dateRange && <div>Date range cannot be empty.</div>}
                    </div>}
                

                {booking !== undefined &&<div>
                    <label className="text-sm font-medium">Start Date</label>
                    <input type="date" hidden={!isEdit} {...register("startDate")}  className="w-full border rounded-lg px-3 py-2"></input>
                </div>}


                {booking !== undefined &&                
                <div>
                    <label className="text-sm font-medium">End Date</label>
                    <input type="date"  hidden={!isEdit}  {...register("endDate")} className="w-full border rounded-lg px-3 py-2"></input>
                </div>}

                <div>
                    <label className="text-sm font-medium">Price</label>
                    <input {...register("price")} readOnly  className="w-full border rounded-lg px-3 py-2"></input>
                </div>
                    
              
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t">
                    <button type="button" onClick={setShow} className="px-4 py-2 border rounded-lg">Cancel</button>
                    {!isEdit? <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-third border text-white rounded-lg">Create Booking 
                    </button> :                    
                    <button type="button" onClick={()=>handleDelete()}  className="px-4 py-2 bg-red-500 border text-white rounded-lg">Delete</button>}
                   
                </div>
          </form>

        </ModalPU>
    )
}