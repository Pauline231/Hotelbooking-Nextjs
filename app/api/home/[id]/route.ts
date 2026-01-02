import { NextRequest, NextResponse } from "next/server";
import { env } from "process";
import prisma from "@/lib/prisma";
import { Hotel } from "@prisma/client";
import { hotelSchema } from "@/app/ui/schema";
import { revalidateTag } from "next/cache";
import { max } from "date-fns";


export async function GET(req:NextRequest, {params}:{params:Promise<{id:string}>}) {
    try{
        const {id} = await params;
        console.log(id)
        const hotel =  await prisma.hotel.findUnique({
            where:{id},
            include:{
                facilities:true
            }
        })
        console.log(hotel);
        return NextResponse.json(hotel, {status:200});
    }catch(error){
        console.error(error,"error");
        return NextResponse.json(
            {error: "Internal Server Error"},
            {status:500}
        );
    }
}


export async function PUT(req:NextRequest, {params}:{params:Promise<{id: string}>}) {
    try{
        const {id} = await params;
        const body = await req.json();
        //const res = hotelSchema.safeParse(body)
        const {success, data} = hotelSchema.safeParse(body)
        if(!success){
            return NextResponse.json(
                {error: "Invalid request data"},
                {status: 400}
            )
        }
        //console.log(data);
        const {name, description, address, costpernight, registrationNo, imagesSrc} = data;
        const hotel = await prisma.hotel.update({where:{id},
            data:{
                name,
                description,
                address,
                costpernight,
                registrationNo,
                imagesSrc
            }
        })
        revalidateTag("hotels","max")
        return NextResponse.json(hotel, {status: 200});
    }catch(error){
        console.error(error, "error")
        return NextResponse.json(
            {error: "Internal Server Error"},
            {status: 500}
        )
    }
    
}