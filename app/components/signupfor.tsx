'use client';
import { useState } from "react";
import { Eye, EyeClosed } from "lucide-react";
import { createUser } from "../actions/actions";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "../ui/schema";


export default function SignUpForm(){

    const { register, handleSubmit, formState:{errors, isSubmitting} } = useForm({resolver:zodResolver(signupSchema)})

    const onSubmit = ()=>{

    }
  {/*  const onSubmit =(formdata:FormData)=>{
        createUser(formdata)
    } */}
    //const [state, formAction]=  useFormState(createUser, initialState)
    const [show, setShow] = useState(false)
return (
    <form onSubmit={handleSubmit(onSubmit)} className="">
          <div className="w-full max-w-[600px]  bg-white rounded-xl p-4 flex flex-col items-center justify-center space-y-5">
                 <p className="text-[20px] w-full  text-third font-medium">Lanka<span className="text-primary">Stay.</span></p>
                 <div className="grid grid-cols-1 space-x-4 sm:grid-cols-2 w-full  space-y-2">
                    <div className="flex flex-col gap-1">
                        <label htmlFor="name" className=" text-primary">Name</label>
                      <input  {...register("name")} className="border-2 focus:outline-none border-secondary text-[12px] text-primary placeholder-secondary   rounded-[10px]  px-2  py-2" placeholder="Enter your name"></input>
                       {errors.name && <p className="text-red-500 text-[12px]">{errors.name.message}</p>}
                    </div>
                      <div className="flex flex-col gap-1">
                        <label htmlFor="email" className="  text-primary">Email</label>
                        <input {...register("email")} className="border-2 focus:outline-none border-secondary  text-[12px] text-primary placeholder-secondary   rounded-[10px]  px-2  py-2" placeholder="name@gmail.com"></input>
                         {errors.email && <p className="text-red-500 text-[12px]">{errors.email.message}</p>}
                    </div>
                      <div className="flex flex-col gap-1">
                        <label htmlFor="phoneNumber" className="  text-primary">Phone No</label>
                        <input {...register("phoneNumber")} type="number" className="border-2 focus:outline-none border-secondary text-[12px] text-primary placeholder-secondary   rounded-[10px]  px-2  py-2" placeholder="With Country Code"></input>
                        {errors.phoneNumber && <p className="text-red-500 text-[12px]">{errors.phoneNumber.message}</p>}
                    </div>
                      <div className="flex flex-col gap-1">
                        <label htmlFor="country" className="  text-primary">Country</label>
                        <input {...register("country")} className="border-2 focus:outline-none border-secondary text-[12px] text-primary placeholder-secondary   rounded-[10px]  px-2  py-2" placeholder="Country Name"></input>
                        {errors.country && <p className="text-red-500 text-[12px]">{errors.country.message}</p>}
                    </div>
                      <div className="flex flex-col gap-1">
                        <label htmlFor="nic" className="  text-primary">Nic</label>
                        <input {...register("nic")} type="number" className="border-2 focus:outline-none border-secondary text-[12px] text-primary placeholder-secondary   rounded-[10px]  px-2  py-2" placeholder="National Identity Card"></input>
                        {errors.nic && <p className="text-red-500 text-[12px]">{errors.nic.message}</p>}
                    </div>
                      <div className="flex flex-col gap-1">
                        <label htmlFor="username" className="  text-primary">Username</label>
                        <input {...register("username")} className="border-2 focus:outline-none border-secondary text-[12px] text-primary placeholder-secondary   rounded-[10px]  px-2  py-2" placeholder="Username"></input>
                        {errors.username && <p className="text-red-500 text-[12px]">{errors.username.message}</p>}
                    </div>
                      <div className="flex flex-col gap-1">
                        <label htmlFor="password" className="  text-primary">Password</label>
                        <div className="border-2 focus:outline-none border-secondary flex flex-row justify-between text-primary placeholder-secondary   rounded-[10px]  px-2  py-2">
                         <input {...register("password")} type={show ? "text" : "password"} placeholder="6+ characters" className="border-none text-[12px] pr-12 text-primary rounded-md focus:outline-none placeholder-secondary"></input>
                         <button type="button" onClick={() => setShow(!show)} className="w-fit">
                            {show ? <Eye size={14} className="text-primary" /> : <EyeClosed size={14} className="text-primary" />}
                        </button>
                        </div >
                         {errors.password && <p className="text-red-500 text-[12px]">{errors.password.message}</p>}

                    </div>
                  

                 </div>
                 <div className="w-full space-y-3">
                  <div className="flex flex-col bg-third text-white w-full rounded-md py-2 gap-1">
                        <button type="submit" className="cursor-pointer w-full">Sign Up</button>
                    </div>
                   <Link href={'/home'} className="w-full"><button type="submit" className="cursor-pointer w-full bg-green-700 w-full p-2 text-white rounded-md">Go Home</button></Link>
                    <Link href={'/login'}><p className="text-[12px] pt-3  text-center underline">Already have an account? Login instead!</p></Link>

                 </div>
                   
                 </div>
    </form>

)
}