import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

const ROLES ={
    ADMIN : "ADMIN",
    COMMON : "COMMON"
}

const ROUTES = {
    LOGIN : "/login",
    ROOT : "/",
    ADMIN_DASH: "/admin",
    HOME: '/home' }

const PUBLIC_API_ROUTES =[
    "/api/auth",
    "/api/home",
    "/home"
]

export async function proxy(request:NextRequest){
    const {pathname} = request.nextUrl;
   // console.log(request.url)
   // console.log(pathname)

    if (PUBLIC_API_ROUTES.some((route)=>pathname.startsWith(route))){
        //console.log("Here")
        return NextResponse.next()
    }

   // console.log(process.env.NEXTAUTH_SECRET)
    const token = await getToken({
        req:request,
        secret: process.env.NEXTAUTH_SECRET
    })
    //console.log(token)
    const userRole = token?.role as string 
    //console.log(userRole)
    const isAuthenticated = !!token;
    //console.log(isAuthenticated)

    const isProtectedRoute =pathname.startsWith(ROUTES.ADMIN_DASH)
  
    if(isProtectedRoute && !isAuthenticated){
        console.log(!isAuthenticated)
       const loginUrl = new URL(ROUTES.LOGIN, request.url);
       console.log(loginUrl)
       //console.log("eekh")
        return NextResponse.redirect(loginUrl)
    }

    if(isAuthenticated && ( pathname === ROUTES.ROOT ||pathname === ROUTES.HOME)){
       // console.log('from here')
        if(userRole === ROLES.ADMIN){
          //  console.log("here")
            return NextResponse.redirect(new URL(ROUTES.ADMIN_DASH, request.url))
        }
        return NextResponse.redirect(new URL("/home", request.url))
    }

    if(pathname.startsWith(ROUTES.ADMIN_DASH)&& userRole!==ROLES.ADMIN){
        return NextResponse.redirect(new URL('/home', request.url) )
    }

    return NextResponse.next();

}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|public|static|images).*)",
  ],
};