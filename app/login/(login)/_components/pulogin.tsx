'use client';
import { useState } from "react";
import ModalPU from "../../../ui/Pu";
import { Eye, EyeClosed } from "lucide-react";
import {signIn} from "next-auth/react"
import { useRouter } from "next/navigation";
import Link from "next/link";

type PuLoginProps={
    open: boolean,
    close: ()=> void
}

export default function PuLogin(){
    const router = useRouter();
    const [show, setShow] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleForm =async(e:any)=>{
        setIsSubmitting(true)
        e.preventDefault();

       await handleSubmit(email, password);
        
        
    }

    async function handleSubmit(email:string, password:string){
        try{
            const res = await signIn("credentials",{
                redirect:false,
                email, 
                password
            } )
            if(res?.ok || !res?.error){
                setIsSubmitting(false)
                router.replace("/home")
                return;
            }
            if(
                res.error ==="Invalid credentials"||
                res.error === "Missing credentials"
            ){
                alert(`${res.error}`)
            }
           0                      
        }catch(error){
            console.log(error)
        }
    }
return(

        <form onSubmit={(e)=>handleForm(e)} className="px-5 h-full justify-center py-5 bg-[url('https://i.ibb.co/pBcDFL1H/image-5.jpg')] bg-cover flex w-full font-poppins flex-col ">
            <div className="w-full bg-[#ffffff] lg:p-10 p-5 space-y-4 rounded-xl mx-auto max-w-[400px]">
         <div className="lg:text-[32px]">Login Account</div>
            <div className="flex flex-col gap-1">
                        <label htmlFor="email" className="lg:text-[24px] text-primary">Email</label>
                        <input name="email" onChange={(e)=>setEmail(e.target.value)} className="border-2 focus:outline-none border-secondary text-primary placeholder-secondary text-[12px] lg:text-[16px] rounded-[10px] px-6 py-3" placeholder="Enter your name"></input>
                        {isSubmitting && !email && <p className="text-red-600 text-[12px]">Email cannot be empty</p>}
                    </div>
             <div className="flex flex-col gap-1">
                        <label htmlFor="password" className="lg:text-[24px] text-primary">Password</label>
                        <div className="border-2 focus:outline-none border-secondary flex flex-row justify-between text-primary placeholder-secondary text-[12px] lg:text-[16px] rounded-[10px] px-6 py-3">
                         <input name="password" onChange={(e)=>setPassword(e.target.value)} type={show ? "text" : "password"} placeholder="6+ characters" className="border-none  pr-3 text-primary rounded-md focus:outline-none placeholder-secondary"></input>
                         <button type="button" onClick={() => setShow(!show)} className="w-fit">
                            {show ? <Eye size={20} className="text-primary" /> : <EyeClosed size={20} className="text-primary" />}
                        </button>
                        </div >
                        {isSubmitting && password.length<8 && <p className="text-red-600 text-[12px]">Password must be at least 8 chars</p>}

        </div>
        <div className="flex flex-col gap-1">
                        <button type="submit" className="cursor-pointer bg-third p-2 text-white rounded-2xl">Log In</button>
                       <Link href={'/home'} className="w-full"><button type="submit" className="cursor-pointer bg-green-700 w-full p-2 text-white rounded-2xl">Go Home</button></Link> 
                        <Link href={'/signup'}><p className="text-[12px] pt-3  text-center underline">No account? Signup instead!</p></Link>
                    </div>
            </div>
           
        </form>

    
)
}