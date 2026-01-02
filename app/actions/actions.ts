'use server';
import { User } from "../types/hotel";
import { bookingSchema, signupSchema } from "../ui/schema";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { includes } from "zod";
import { FacilityType, ROLE } from "@prisma/client";
import { revalidatePath, revalidateTag } from "next/cache";
import { max } from "date-fns";

type createBookingParams ={
    startDate: Date|undefined,
    endDate: Date|undefined,
    hotelId: string,
    userId: string,
    price: string,
}

type deleteHotelImgProsp ={
    hotelId: string,
    img: string
}

type createFacilityParams = {
    type:string, 
    quantity: string,
    hotelid: string
}

export async function createUser(formdata:FormData) {
    const rawData = Object.fromEntries(formdata.entries())
    //console.log(rawData)
    const parsed = signupSchema.safeParse(rawData);
    console.log(parsed)
    if(!parsed.success){
        return{
            error: parsed.error.flatten().fieldErrors
         
        }
    }
    const data = parsed.data;
    console.log(data);

    const existingUser = await prisma.user.findUnique({
        where:{email: data.email},
    })

    if(existingUser){
            return{error:{email:["Email already exists."]}}
    }
    const existingPhoneNo = await prisma.user.findUnique({
        where:{phoneNumber: data.phoneNumber}
    })

    if(existingPhoneNo){
        return {error:{phoneNumber:["PhoneNumber already exists."]}}
    }

    const hashedPassword = await bcrypt.hash(data.password, 12);

    await prisma.user.create({
        data:{
            name: data.name,
            email: data.email,
            username: data.username,
            password: hashedPassword,
            phoneNumber: data.phoneNumber,
            country: data.country,
            nic: data.nic
        }
    })
    return {success:true}
}   

export async function createBooking({startDate,endDate,price,hotelId, userId}:createBookingParams) {
    if(!startDate|| !endDate||!price ||!hotelId ||!userId ){
        return {error:"Missing credentials"}
    }
    await prisma.booking.create({
        data:{
            hotelId,
            userId,
            startDate,
            endDate,
            price
        }
    })
    return {success:true}
}

export async function deleteHotelImage({hotelId, img}: deleteHotelImgProsp){
    try{
    const hotel= await prisma.hotel.findUnique({where:{id:hotelId}})
        console.log(hotel)
    
    if(!hotel){
        return {error: "Hotel not found",status:400}   
    }

     const updatedImgs = hotel.imagesSrc.filter((url)=>url !=img)
      
     await prisma.hotel.update({
        where:{id:hotelId},
        data:{imagesSrc: updatedImgs}
    })
        return {success:true, message:"Hotel updated successfully."}

    } 
    catch(error){
        return {error: error};
    } 
}

export async function fetchAllUsers():Promise<User[]>{
    try{
        const users = await prisma.user.findMany({
        })
          if (!users.length) {
      return [];
    }
        return users
    }catch(error){
        throw new Error("Failed Fetch Users")
    }
}


export async function deleteBooking(bookingid:string) {
    try{
         const booking = await prisma.booking.findUnique({where:{id:bookingid}})
    if(!booking){
        return {error:"Could not find booking"}
    }else{
    await prisma.booking.delete({where:{id:bookingid}})
    return NextResponse.json({
        success:"Booking deleted Successfully",
        status: 200, 
    })
    }
    }catch(error){
        throw new Error("Failed to Delete Booking")
    }
   
}


export async function deleteHotel(hotelId: string){
    try{
        const hotel = prisma.hotel.findUnique({where:{id:hotelId}});
        if(!hotel){
            return {error:"Could not find hotel to delete"}
        }
        await prisma.hotel.delete({where:{id:hotelId}})
        return {
            success:"Hotel deleted succesfully",
            status:200
        }
    }catch(error){
        throw new Error("Failed to Delete Hotel")
    }
}

export async function createFacility({type,quantity, hotelid }:createFacilityParams) {
    try{
        console.log(quantity)
        if(type in FacilityType){
    
            const realType = type as FacilityType
            console.log(realType);
            const newFacility = await prisma.facility.create({
                data:{
                    type: realType,
                    Quantity: quantity,
                    hotelId:hotelid
                }
            })
            revalidateTag('hotels',"max")
            return {
                success: "Facility created successfully.",
                status: 200
            }
        }else{
            throw new Error("Could not create Facility")
        }
    }catch(error){
        return {error:error}
    }
}

export async function deleteFacility(id:string) {
    try{
        const facility = await prisma.facility.findUnique({
            where:{id}
        })
        if(!facility){
            return {message: "Facility cannot be find"}
        }
        await prisma.facility.delete({where:{id}})
        //revalidateTag('hotels', 'max')
        revalidatePath("/admin/hotels")
        return {success:"Facility deleted successfully",
            status: 200
        }
    }catch(error){
        return {error:error}
    }
}