import { NextRequest, NextResponse } from "next/server";
import { env } from "process";
import prisma from "@/lib/prisma";
import { hotelSchema } from "@/app/ui/schema";
import { revalidateTag } from "next/cache";


export async function GET(req:NextRequest) {
    try{
        const hotels =  await prisma.hotel.findMany({orderBy:{
            createdAt:"desc"
        },include:{facilities:true}});
        return NextResponse.json(hotels, {status:200});
    }catch(error){
        console.error(error,"error");
        return NextResponse.json(
            {error: "Internal Server Error"},
            {status:500}
        );
    }
}

export async function POST(req:NextRequest) {
    try{
        const body = await req.json();
        //console.log(body)
        //const res = hotelSchema.safeParse(body);
        //console.log(res)
        const {success, data} = hotelSchema.safeParse(body)
        if(!success){
            return NextResponse.json(
                {error: "Invalid request data"},
            {status: 400}
            )
        }
 
        const {name, description, address, costpernight, registrationNo,imagesSrc} = data;
        const hotel = await prisma.hotel.create({
            data:{
                name,
                description,
                address,
                costpernight,
                registrationNo,
                imagesSrc
            }
        })
        revalidateTag("hotels", "max")
        return NextResponse.json(hotel, {status: 200});
    }catch(error){
        console.error(error, "error");
        return NextResponse.json(
            {error: "Internal Server Error"},
            {status: 500}
        )
    }
}