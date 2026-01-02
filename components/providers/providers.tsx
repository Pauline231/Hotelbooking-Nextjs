"use client";

import { SessionProvider as NextAuthProvider } from "next-auth/react";

export default function Providers({children}:{children:React.ReactNode}){
return(
    <NextAuthProvider>
        {children}
    </NextAuthProvider>
)
}