import { NextRequest, NextResponse } from "next/server";
import { authOptions } from "../auth/[...nextauth]/route";
import prisma from "@/lib/prisma";
import { getServerSession } from "next-auth";

export async function GET(req:NextRequest){
    try{
        const session = await getServerSession(authOptions);
        console.log(session)
        if(!session) {
            return  NextResponse.json({
                error:"User not logged in"
            },
        {status:401})
        } 
        const id=session?.user?.id;
        const user = await prisma.user.findUnique({
            where:{id},
            include:{
                bookings:{
                    include: {
                        hotel:true,
                    }
                }

            }
        })
        return NextResponse.json(user);

    }catch(error){
        console.error(error,"error")
        return NextResponse.json(
            {
                error: "Internal Server Error"
            },
            {status:500}
        )
    }
}