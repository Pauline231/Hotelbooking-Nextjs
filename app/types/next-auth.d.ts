import { StringToBoolean } from "class-variance-authority/types";
import NextAuth, {DefaultSession, DefaultUser} from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth"{
    interface Session{
        user: {
            id: string;
            role: string;
            name: string;
            username: string;
        }&DefaultSession["user"]
    }

    interface User extends DefaultUser{
        id: string;
        role: string;
    }
}

declare module "next-auth/jwt"{
    interface JWT{
        id: string;
        role: string;
        expiresAt?:number;
        username: string;
    }
}