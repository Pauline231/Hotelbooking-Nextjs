import { redirect } from "next/navigation";
import AdminTopBar from "./_components/admintopbar";
import AdminSidebar from "./_components/sidebar";



export default function Admin(){
    redirect('/admin/hotels')
    return (
        <div className="flex flex-row  w-full ">
            
        </div>

    )
}