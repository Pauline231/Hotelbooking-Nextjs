import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { error } from "console";

const prisma =  new PrismaClient();

export async function POST(req:Request) {
    try{
        const {name, email , password, username, role, phoneNumber, country, nic} = await req.json();
        
        if(!name || !email || !password || !username || !role || !phoneNumber || !country || !nic){
            return NextResponse.json(
                {error: "Data field are missing"},
                {status:400}
            );
        }

        const existingUser = await prisma.user.findUnique({
            where:{email}
        });

        if(existingUser){
            return NextResponse.json(
                {error: "User already exists"},
                {status:400}
            )
        }

        const existingPhoneNo =await prisma.user.findUnique({
            where:{phoneNumber}
        })

        if(existingPhoneNo){
            return NextResponse.json(
                {error:"Phone number already exists"},
                {status:400}
            )
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        //Create User
        const newUser = await prisma.user.create({
            data:{
                name,
                email,
                username,
                password:hashedPassword,
                role,
                phoneNumber,
                nic,
                country
            }
        })

        return NextResponse.json(
            {message: "User created successfully."},
            {status: 201}
        )

    }catch(err){
        console.log("SignUP error:", err)
        return NextResponse.json({
            error :"Internal server error"
        },{status:500})
    }
}