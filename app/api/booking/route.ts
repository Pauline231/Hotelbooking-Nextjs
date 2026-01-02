import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request:NextRequest) {
    try{
        const booking = await prisma.booking.findMany({
            include:{user:true,hotel:true},
            orderBy:{createdAt:"desc"}
        });
        return NextResponse.json(booking,{status:200});
       // console.log(body)
        
    }catch(err){
        console.error("Booking Post error:", err)
        return NextResponse.json(
            {error: "Server error"},
            {status:500}
        );
    }
    
}