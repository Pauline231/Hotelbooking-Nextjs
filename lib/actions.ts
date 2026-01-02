"use server";

import { StringToBoolean } from "class-variance-authority/types";
import prisma from "./prisma";
import bcrypt from "bcryptjs";

interface signUpData {
    name: string;
    email: string;
    username: string;
    password: string;
    phoneNumber: string;
    country: string;
    nic: string;
}

export async function signUp(data:signUpData) {
        const {name, email , password, username, phoneNumber, country, nic} = data;
}