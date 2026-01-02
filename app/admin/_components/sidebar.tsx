'use client';

import { BookIcon, Hotel, HotelIcon, LinkIcon, User } from "lucide-react"
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {signOut} from "next-auth/react"




const links = [
  { name: 'Hotels', href: '/admin/hotels', icon: HotelIcon },
  {
    name: 'Bookings',
    href: '/admin/bookings',
    icon: BookIcon,
  },
  { name: 'Customers', href: '/admin/customers', icon: User },
];

export default function AdminSidebar(){
const pathname = usePathname();
 const handleLogout=()=>{
    signOut({
      callbackUrl:"/home"
    })}
    return (
        <aside className="w-full max-w-[400px] fixed text-[18px] h-auto font-poppins  px-3">
            <div className="w-full pb-10 justify-between h-screen flex flex-col space-y-5">
                <div>
                 <Link href={'/home'}><p className="text-[32px] py-4 text-third font-medium">Lanka<span className="text-primary">Stay.</span></p></Link>
                <div className="flex flex-col space-y-3">
                    {links.map((link)=>(
                       <Link key={link.name} href={link.href}>
                        <div key={link.name} className={clsx(
                            'px-2 py-1  rounded-xl flex flex-row space-x-2 items-center',
                            {'bg-blue-700 text-white':pathname===link.href}
                        )}><link.icon className="w-6 h-8"/><p>{link.name}</p></div>
                        </Link> 
                    ))}
                </div>
                </div>
                <button onClick={handleLogout} className="pt-[5px] cursor-pointer pb-1.5 px-[26px] bg-third rounded-[7px] max-sm:hidden font-medium  lg:text-[20px] text-white">Log Out</button>
            </div>
        </aside>
    )
}