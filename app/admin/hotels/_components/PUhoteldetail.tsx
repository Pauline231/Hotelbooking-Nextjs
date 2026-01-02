'use client';
import ModalPU from "@/app/ui/Pu";
import { useState, useEffect } from "react";
import { Facility, FacilityNameType, facilityType, Hotel } from "@/app/types/hotel";
import { createFacility, deleteFacility, deleteHotel, deleteHotelImage } from "@/app/actions/actions";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { Trash } from "lucide-react";
import { includes } from "zod";


type hoteldetailprop ={
    hotel?: Hotel,
    show: boolean,
    setShow: ()=>void,
}

interface resdata {
    success: string,
    data: imgbbres
}
type imgbbres = {
    id: string,
    url: string
}

type deleteimg ={
    hotelId: string,
    img: string
}




export default function PUhotelDetail({hotel, show, setShow}:hoteldetailprop){
  const router = useRouter()
  console.log(hotel,show)


    


    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [address, setAddress] = useState('');
    const [costPerNight, setCostPerNight] = useState('');
    const [imagesSrc, setImagesSrc] = useState<string[]>([])
    const [registration, setRegistration] = useState('')

    const [isSubmitting, setIsSubmitting] = useState(false) 

    const [loading, setLoading] = useState(false);
    const [imgUrl, setImgUrl] = useState<string[]>([]);
    
    //Facilities
    const [facilities, setFacilities] = useState<Facility[]|undefined>([]);

    console.log(facilities)
    const [newFacilityType, setNewFacilityType] = useState('');
    console.log(newFacilityType)
    const [newFacilityQty, setNewFacilityQty] = useState('');
     console.log(newFacilityQty)

    const allfacilities= facilities?.map((facility)=>String(facility.type))
    console.log(allfacilities)
     
    let remainingFacilities=[]

   
    if(allfacilities){
         remainingFacilities = facilityType.filter((item)=>!allfacilities.includes(item.name))
         console.log(remainingFacilities)
    }else{
       remainingFacilities = facilityType
    }
    console.log(remainingFacilities)
    
    useEffect(() => {
      if(!hotel){
          setName('');
          setDescription('');
          setAddress('');
          setCostPerNight('');
          setImagesSrc([]);
          setRegistration('')
          setIsSubmitting(false)
          setFacilities([]);
      }else{
    setName(hotel.name);
    setDescription(hotel.description);
    setAddress(hotel.address);
    setCostPerNight(hotel.costpernight);
     setRegistration(hotel?.registrationNo);
      setImagesSrc(hotel.imagesSrc);
      setFacilities(hotel.facilities);
      setNewFacilityType('');
      setNewFacilityQty('');
    } }, [hotel,show]);

    //console.log(imgUrl)

    const handleDeletepreview = (img:string)=>{
         setImgUrl((prev)=>prev.filter((url)=>url!=img))
        setImagesSrc((prev)=> prev.filter((url)=>url!=img))
       // console.log(imgUrl)
        //console.log('munu', imgUrl)
    }
    
    const handleDeleteImg = async (img:string )=>{
       // console.log(hotelId)
       // console.log(img)
       // alert('hello')
          setImagesSrc((prev)=>prev.filter((url)=>url!=img))
   {/*   const res = await deleteHotelImage({hotelId, img})
      if(res.success){
        setImagesSrc((prev)=>prev.filter((url)=>url!=img))
      }else{
        alert("couldnot delete image")
      } */}
    }


    const handleImagePreview =async (e:React.ChangeEvent<HTMLInputElement>)=>{
        const file = e.target.files?.[0];
        console.log(file)
        if(!file) return;
        setLoading(true);
        try{
            const formData= new FormData();
            formData.append('image', file);
            console.log(formData)

            console.log(process.env.NEXTAUTH_URL)

            const API_KEY = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
            console.log(API_KEY)
            
            const res = await fetch(`https://api.imgbb.com/1/upload?key=${API_KEY}`,{
                method: "POST",
                body: formData,
            })
            
            const {data, success}:resdata = await res.json();
            console.log(data.url)
            
            if(success){
              setImagesSrc((prev)=>[...(prev||[]), data.url])
              setImgUrl((prev) => [...(prev|| []), data.url]);
                console.log(imgUrl)
            }else{
                console.error("upload failed", data)
            }
        }catch(error){
            console.log(error)
        }finally{
            setLoading(false)
        }
}

  const handleDelete = async()=>{
    if(!hotel){
      return 
    }
    const hotelId = hotel.id
    const {success, status}=  await deleteHotel(hotelId);
    if(!success){
     return
    }
    setShow();
    router.refresh(); }



    const handleSave =  async()=>{
      setIsSubmitting(true)

        const payload ={
          name,
          description,
          address,
          costpernight:costPerNight,
          registrationNo: registration,
          imagesSrc: imagesSrc
        }
       // console.log(payload)

        const url = hotel !== undefined?`${process.env.NEXT_PUBLIC_BASE_URL}/api/home/${hotel.id}`:`${process.env.NEXT_PUBLIC_BASE_URL}/api/home` 
        //console.log(url)
        const res = await fetch(url,{
          method: hotel?"PUT":"POST",
          headers:{
              "Content-Type":"application/json"
          },
          body: JSON.stringify(payload)
        })
          //console.log(res)
        if (!res.ok){
          alert("Failed to update hotel.")
          return
        }
        setIsSubmitting(false);
        setShow()
        router.refresh();

    }

    const handleCreateFacility = async()=>{
      console.log(newFacilityQty, newFacilityType)
      if(hotel){
        const res = await createFacility({type:newFacilityType, quantity:String(newFacilityQty), hotelid:hotel?.id});
        if(!res.success){
          alert("Could not create Facility")
          console.log(res.error)
        }
        router.refresh();
        setNewFacilityQty('');
      }else{
        alert("Create Hotel First")
      }
    }

    const handleFacilityDelete = async(id:string)=>{
       const res = await deleteFacility(id);
      if(res.success){
        alert("Deleted successfully.")
        router.refresh()
      }
    }





    return (
        <ModalPU open={show} onClose={()=>setShow()} >
          <div className="w-full  bg-white rounded-2xl p-6 space-y-6">
  
  {/* Header */}
  <div className="flex items-center justify-between">
    <h2 className="text-2xl font-semibold">{hotel==undefined?"Create Hotel":"Edit Hotel"}</h2>
    <button onClick={()=>setShow()} className="text-gray-500 hover:text-black">✕</button>
  </div>
                                                                                     
  {/* Image Section 
   <div className="flex gap-6">
    <div className="w-48 h-32 rounded-lg overflow-hidden border">
      <img
        src={hotel.imagesSrc[0]}
        alt="Hotel"
        className="w-full h-full object-cover"
      />
    </div>

    <div className="flex flex-col justify-center gap-2">
      <label className="text-sm font-medium">Change Image</label>
      <input
        type="file"
        accept="image/*"
        className="text-sm"
      />
    </div>
  </div>*/}

<div>


  <div className="flex gap-4">
    {imagesSrc && imagesSrc.map((img, index) => (
      <div
        key={index}
        className="relative w-32 h-24 rounded-lg overflow-hidden border"
      >
        <img
          src={img}
          alt={`Hotel image ${index + 1}`}
          className="w-full h-full object-cover"
        />

        {/* Replace Image */}
        <label className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center cursor-pointer">
        
        </label>

        {/* Remove Image */}
        <button onClick={()=>handleDeleteImg(img)} className="absolute top-1 cursor-pointer right-1 bg-white rounded-full p-1 text-xs">
          ✕
        </button>

      </div>
      
    ))}

    {/* Add Image */}
    {(!imagesSrc || imagesSrc?.length < 3) && (
         
      <label className="w-32 h-24 border-dashed border-2 rounded-lg flex items-center justify-center cursor-pointer text-sm text-gray-500 hover:bg-gray-50">
        {loading && <p>Uploading...</p>}
        <input onChange={handleImagePreview} type="file" className="hidden" accept="image/*" />
        + Add
      </label>
    )}


  </div>
    {imagesSrc.length==0 && isSubmitting==true && <div className="text-red-500 text-[12px]">Hotel images  cannot be empty</div> }

</div>
 {/* <div className="flex gap-4">
    {imgUrl.map((img, index) => (
      <div
        key={index}
        className="relative w-32 h-24 rounded-lg overflow-hidden border"
      >
        <img
          src={img}
          alt={`Hotel image ${index + 1}`}
          className="w-full h-full object-cover"
        />

      
        <button onClick={()=>handleDeletepreview(img)} className="absolute top-1 right-1 bg-white rounded-full p-1 text-xs">
          ✕
        </button>
      </div>
    ))}</div> */}
 

  {/* Form Fields */}
    


  <div className="grid grid-cols-2 gap-4">
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium">Hotel Name</label>
      <input
        type="text"
        onChange={(e)=>setName(e.target.value)}
        value={name}
        className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
      />
      {isSubmitting==true && !name && <div className="text-red-500 text-[12px]">Hotel name cannot be empty</div> }
    </div>

    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium">Cost Per Night</label>
      <input
        type="number"
        onChange={(e)=>setCostPerNight(e.target.value)}
        value={costPerNight}
        className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
      />
      {isSubmitting==true && !costPerNight && <div className="text-red-500 text-[12px]">Cost per night cannot be empty</div> }

    </div>

    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium">Location</label>
      <input
        type="text"
        onChange={(e)=>setAddress(e.target.value)}
        value={address}
        className="border rounded-lg px-3 py-2"
      />
       {isSubmitting==true && !address && <div className="text-red-500 text-[12px]">Location cannot be empty</div> }

    </div>
   

      <div className="flex flex-col gap-1">
      <label className="text-sm font-medium">Registration No</label>
      <input
        type="number"
        onChange={(e)=>setRegistration(e.target.value)}
        value={hotel?hotel.registrationNo:registration}
        className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
      />
       {isSubmitting==true && !registration && <div className="text-red-500 text-[12px]">Registration Number cannot be empty</div> }

    </div>
  </div>

<div className="w-full">

  <div className="w-full">
    {facilities?.length!==0 &&
    <div className="w-full">
      <label className="text-sm font-medium">Facilities</label>
   <div className="grid grid-cols-2">
    {facilities?.map((facility)=>(
       <div key={facility.id} className="flex w-full space-x-2 space-y-2 flex-row">
          <input type="text" disabled defaultValue={facility.type} className="bg-white px-2 w-full border rounded-lg py-2 placeholder-gray-500" placeholder="Qty"></input>
           <input type="quantity" disabled defaultValue={facility.Quantity} className="bg-white px-2 w-[120px] border rounded-lg py-2 placeholder-gray-500" placeholder="Qty"></input>
          <button className="p-2 h-fit rounded-md bg-none w-[150px] font-poppins text-red-700"><Trash onClick={()=>handleFacilityDelete(facility.id)} className="w-6 h-6"/></button>
       </div>
    ))}
   </div>
    </div>}
     
  
    
{hotel!==undefined &&<div className="w-full">
<label className="text-sm font-medium">Add Facility</label>

                <div className="flex flex-row space-x-2">
                <select value={newFacilityType} onChange={(e)=>setNewFacilityType(e.target.value)} className="w-full border rounded-lg px-3 py-2"> 
                    <option value="">Select Facility</option>
                    {remainingFacilities && remainingFacilities.map((item)=>(
                        <option key={item.name} value={item.name}  >{item.name} </option>
                    ))}
                </select>
                <input type="number" value={newFacilityQty} onChange={(e)=>setNewFacilityQty(String(e.target.value))} className="bg-white px-2 w-[120px] border rounded-lg py-2 placeholder-gray-500" placeholder="Qty"></input>
                <button onClick={handleCreateFacility} className="p-2 rounded-md bg-third w-[150px] font-poppins text-white">+ Add</button>
                </div>
</div>
  }

            
    
            </div>

</div>
   
  <div className="flex flex-col gap-1">
    <label className="text-sm font-medium">Description</label>
    <textarea
      onChange={(e)=>setDescription(e.target.value)}
      value={description}
      rows={4}
      className="border rounded-lg px-3 py-2 resize-none"
    />
     {isSubmitting==true && !description && <div className="text-red-500 text-[12px]">Description cannot be empty</div> }
     {isSubmitting==true && description &&description.length < 150 && <div className="text-red-500 text-[12px]">Description  must be longer than 150 characters.</div> }

  </div>

<div >

</div>
  {/* Footer Actions */}
  <div className='flex  gap-3 pt-4 border-t justify-between'>
     {hotel &&<button onClick={()=>handleDelete()} className="px-4 py-2 rounded-lg  bg-red-600 text-white border">
      Delete
    </button> }
    <div className="space-x-4">
  <button onClick={setShow} className="px-4 py-2 rounded-lg border">
      Cancel
    </button>
    
    <button onClick={handleSave} className="px-4 py-2 rounded-lg bg-primary text-white">
      {hotel?"Save Changes":"Create New Hotel"}
    </button>
    </div>
    
  
  </div>
</div>

        </ModalPU>
    )
}