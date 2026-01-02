import AllHotels from "./_components/allhotels";


 async function getAllHotels(){
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/home`,{
      next: {tags:["hotels"]}
   })
   console.log(res)
    return res.json();
}
export default async function Hotels(){
    const hotels = await getAllHotels();
   console.log(hotels)
     return(
        <div className="">
        <AllHotels hotels={hotels}/>
        </div>
     )
}