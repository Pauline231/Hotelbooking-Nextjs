'use client';
import { Hotel } from "@prisma/client";
import { use, useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import check from "../../public/icons/check.svg"
import { DateRangePicker } from "./dateRangePicker";
import bookingthird from "../../public/images/bookingthird.svg"
import { DateRange } from "react-day-picker";
import { useRouter } from "next/navigation";
import { createBooking } from "../actions/actions";
import { useSession } from "next-auth/react";



export default  function Booking(hotel:Hotel) {
   
    const router = useRouter();
     const session = useSession();
        if(!session||!session.data){
        router.replace('/login')
    }else{
        const userId = session.data.user.id
    
    
    
    const [navstate, setNavstate] = useState(1);
    const [stayTime, setStayTime] =useState('0');
    const [cost,setCost] = useState('')
    const [dateRange, setDateRange] = useState<DateRange | undefined>();
    const [startDate, setStartDate]= useState<Date>()
    const [endDate, setEndDate] = useState<Date| undefined>()

    const handleLast=()=>{
        router.push('/home')
    }
    
    const handleBook=()=>{
        if (Number(stayTime) == 0){
            alert('Please select date you want to book.')
        }else{
            setNavstate(2)
        }
    }



    function getDateRangeInterval(range: { from?: Date; to?: Date }) {
     if (!range.from || !range.to) return 0;

            const oneDay = 1000 * 60 * 60 * 24;

            // Normalize dates to avoid timezone issues
            const from = new Date(range.from.setHours(0, 0, 0, 0));
            const to = new Date(range.to.setHours(23, 59, 59, 999));
            
            setStartDate(from);
            setEndDate(to);
        
            return Math.round((to.getTime() - from.getTime()) / oneDay);
                }

    const handleChange =(range:DateRange | undefined)=>{
        setDateRange(range);
        console.log(dateRange)
        const interval = getDateRangeInterval({from:range?.from, to:range?.to});
        setStayTime(String(interval))
       // console.log(interval)
    
        const cost = Number(hotel.costpernight) * interval;
       // console.log(cost)
        setCost(String(cost));
    }

    const handlePay =()=>{
        console.log('hello')
        setNavstate(3);
        if (!startDate || !endDate) {
        return alert('Please select dates first.')
        }
        createBooking({
            hotelId: hotel.id,
            price: cost,
            startDate,
            endDate,
            userId
        })
    }

    return (
        <div className="w-full flex flex-col font-poppins items-center">
            <div className="w-full flex justify-center py-5 border-b  border-[#e5e5e5]">
            <p className="text-[26px] text-third font-medium">Lanka<span className="text-primary">Stay.</span></p>
            </div>

            <div className="flex flex-row items-center  py-5 lg:py-[50px]">
                
                {navstate>=1?<div className="flex flex-row items-center"><div className="lg:px-4 lg:py-5  w-[30px] h-[30px] lg:w-[60px] lg:h-[60px] flex justify-center items-center  bg-[#1abc9d] text-white rounded-[999px]"><Image src={check} className="w-4 lg:w-15" alt="check"/></div><div className="w-[55px] h-1 bg-[#1abc9d]"></div></div>
                :<div className="flex flex-row items-center"><div className="lg:px-[18px] lg:py-[7px] bg-[#e6e6e6] w-[30px] h-[30px] lg:w-[60px] lg:h-[60px] rounded-4xl flex flex-col justify-center  items-center text-[#898989] text-[12px]  lg:text-[24px]">1</div><div className="w-[55px] h-1 bg-[#e5e5e5]"></div></div>}
                        
                  {navstate>=2?<div className="flex flex-row items-center"><div className="lg:px-4 lg:py-5 w-[30px] h-[30px] lg:w-[60px] lg:h-[60px] flex justify-center items-center  bg-[#1abc9d] text-white rounded-[999px]"><Image src={check} className="w-4 lg:w-15" alt="check"/></div><div className="w-[55px] h-1 bg-[#1abc9d]"></div></div>
                :<div className="flex flex-row items-center"><div className="lg:px-[18px] lg:py-[7px] bg-[#e6e6e6] lg:w-[60px] lg:h-[60px] w-[30px] h-[30px] rounded-4xl flex flex-col justify-center  items-center text-[#898989]  lg:text-[24px]">2</div><div className="w-[55px] h-1 bg-[#e5e5e5]"></div></div>}
          
                {navstate>=3?<div className="lg:px-4 lg:py-5 lg:w-[60px] lg:h-[60px] w-[30px] h-[30px] flex justify-center items-center bg-[#1abc9d] text-white rounded-[999px]"><Image src={check} className="w-4 lg:w-15" alt="check"/></div>:<div className="lg:px-[18px] lg:py-[7px] bg-[#e6e6e6] lg:w-[60px] lg:h-[60px] w-[30px] h-[30px] rounded-4xl flex flex-col justify-center  items-center text-[#898989] lg:text-[24px]">3</div>}
            </div>

            <div id="booking-header" className="md:pb-20 px-4 pb-8 pt-4">
                {navstate===1&&<div className="flex flex-col space-y-1 items-center"><p className="text-primary font-semibold text-[18px] lg:text-[36px]">Booking Information</p>
                <p className="text-secondary font-light text-[12px] md:text-[18px]">Please fill up the blank fields below</p>
                </div>}
                 {navstate===2&&<div className="flex flex-col space-y-1 items-center"><p className="text-primary font-semibold text-[18px] lg:text-[36px]">Payment</p>
                <p className="text-secondary font-light text-[12px] md:text-[18px]">Kindly follow the instructions below</p>
                </div>}
                 {navstate===3&&<div className="flex flex-col space-y-1 items-center"><p className="text-primary font-semibold  text-[18px] lg:text-[36px]">Booking Information</p>
                </div>}
            </div>

            {navstate==1&&<div id="booking-main" className="flex flex-col p-4 space-y-4  md:flex-row">
                    <div className="md:pr-20 pr-2 space-y-4 font-poppins  border-r">
                        <Image src={hotel.imagesSrc[0]} width={421} height={316} alt={hotel.name} className="rounded-4xl"/>
                        <div className="flex flex-row  justify-between"> 
                            <span className="text-primary  lg:text-[20px] font-semibold">{hotel.name}</span>
                            <span className="text-secondary font-light font-poppins text-[12px] lg:text-[15px]">{hotel.address}</span>
                        </div>
                    </div>
                    <div className="space-y-[35px] pl-2 md:pl-[72px] w-full lg:max-w-[320px] ">
                        <div className="flex flex-col space-y-6 w-full">
                            <div className="flex flex-col space-y-2 w-full">
                                <p className=" text-[14px] lg:text-[16px] max-lg:text-center leading-[170%]">How long will you stay?</p>
                                <div className="flex flex-row items-center justify-between bg-[#f5f6f8]  ">
                                    <div className="bg-[#e74b3c] rounded-lg flex items-center justify-center w-[45px] h-[45px]">
                                        <span className="text-white"></span>
                                    </div>
                                    <div><span className="">{stayTime} days</span></div>
                                    <div className="bg-[#1ABC9C] rounded-lg flex items-center justify-center w-[45px] h-[45px]">
                                        <span className="text-white"></span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col space-y-2">
                                <p className="text-[14px] lg:text-[16px] max-lg:text-center leading-[170%]">Pick a Date</p>
                                <DateRangePicker onChange={handleChange}/>
                            </div>
                            <div className="w-full max-lg:text-center">
                                <span className="lg:text-[24px] w-full leading-[170%] text-secondary">You will pay <span className="text-primary">${cost} USD</span> per <span className="text-primary">{stayTime} Days</span></span>
                            </div>
                        </div>
                    </div>
            </div>}

            {navstate===2 &&<div id="booking-main" className="flex p-4  space-y-6 flex-col md:flex-row text-[18px] lg:text-[24px] items-center text-primary leading-[170%]">
                <div className=" pr-4 md:pr-20 font-poppins max-md:text-center flex flex-col space-y-[22px] border-r">
                        <span>Transfer LankaStay:</span> 
                        <span className="max-w-[355px]">{stayTime} Days at {hotel.name}, {hotel.address}</span>
                        <span>Total: <span className="text-primary font-bold">${cost} USD</span></span>  
                        <span>Initial Payment: <span className="text-primary font-bold">${cost}</span></span>                 
                    </div>
                
                <div className="space-y-[35px] md:pl-[72px] w-full  lg:max-w-[320px] ">
                        <div className="flex flex-col space-y-6  w-full">
                            <div className="flex flex-col space-y-2 w-full">
                                <p className="text-[16px] leading-[170%]">Card </p>
                               
                                <div className="bg-[#f5f6f8] flex items-center py-[9px] px-3.5 w-full rounded-lg">
                                    <input className="focus:outline-none text-primary text-[16px] leading-[170%] placeholder-secondary w-full" placeholder="Payment card number"></input>
                                </div>
                            </div>

                             <div className="flex flex-col space-y-2 w-full">
                                <p className="text-[16px] leading-[170%]">Bank</p>
                               
                                <div className="bg-[#f5f6f8] flex items-center py-[9px] px-3.5 w-full rounded-lg">
                                    <input className="focus:outline-none text-primary text-[16px] leading-[170%] placeholder-secondary w-full" placeholder="Select Bank"></input>
                                </div>
                            </div>


                             <div className="flex flex-col space-y-2 w-full">
                                <p className="text-[16px] leading-[170%]">Exp Date</p>
                               
                                <div className="bg-[#f5f6f8] flex items-center py-[9px] px-3.5 w-full rounded-lg">
                                    <input className="focus:outline-none text-primary text-[16px] leading-[170%] placeholder-secondary w-full" placeholder="Validation Date"></input>
                                </div>
                            </div>


                             <div className="flex flex-col space-y-2 w-full">
                                <p className="text-[16px] leading-[170%]">CVV</p>
                               
                                <div className="bg-[#f5f6f8] flex items-center py-[9px] px-3.5 w-full rounded-lg">
                                    <input className="focus:outline-none text-primary text-[16px] leading-[170%] placeholder-secondary w-full" placeholder="Beside the Card"></input>
                                </div>
                            </div>                             
                        </div>
                    </div>
                </div>}
 
                {navstate===3 && 
                <div className="flex flex-col items-center">
                    <Image src={bookingthird} alt="booking"/>
                    <span className="text-[18px] font-light max-w-[396px] text-third text-center">Please check your email & phone Message. We have sent all the Information </span>
                </div>}

                <div className="flex flex-col space-y-4 lg:space-y-[27px] lg:pt-10 px-4 pt-8 pb-10 items-center">
                  {navstate===1 &&<button onClick={()=>handleBook()} className="py-2.5 px-[26px] w-full max-w-[323px] hover:cursor-pointer bg-third rounded-[7px] font-medium  lg:text-[20px] text-white">Book Now</button>}
                {navstate===2 &&<button onClick={()=>handlePay()} className="py-2.5 px-[26px] w-full max-w-[323px] hover:cursor-pointer bg-third rounded-[7px] font-medium  lg:text-[20px] text-white">Pay Now</button>}

                  {navstate!==3 &&<button onClick={()=>router.back()} className="py-2.5 px-[26px] w-full max-w-[300px] hover:cursor-pointer bg-[#f5f6f8] rounded-[7px] font-medium  lg:text-[20px] text-[#b3b3b3]">Cancel</button>}
                  {navstate==3 &&<span onClick={handleLast} className="text-[16px] font-medium text-secondary">Go to Dashboard</span>}

                </div>
        </div>
    )
}}