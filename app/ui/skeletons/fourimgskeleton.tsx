
export default function FourImageSkeleton(){
    return(
            <div className="flex gap-4 w-[1440px] px-[150px] animate-pulse">
      {/* Left large image */}


      {/* Right grid of 4 images */}
      <div className="w-1/2 grid grid-cols-4 gap-4">
        <div className="h-180 bg-gray-300 rounded-2xl"></div>
        <div className="h-180 bg-gray-300 rounded-2xl"></div>
        <div className="h-180 bg-gray-300 rounded-2xl"></div>
        <div className="h-180 bg-gray-300 rounded-2xl"></div>
      </div>
    </div>

    )
}