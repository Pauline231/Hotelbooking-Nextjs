import { fetchAllUsers } from "@/app/actions/actions"
import AllUsers from "./_components/customerTable";




export default async function Customers(){
    const users = await fetchAllUsers();
    
    return(
        <div>
            <AllUsers users={users}/>
        </div>
    )
}