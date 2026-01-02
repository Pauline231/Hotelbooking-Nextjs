
export default function ImageSkeleton(){
    return(
            <div className="flex gap-4 w-[1440px] px-[150px] animate-pulse">
      {/* Left large image */}
      <div className="w-1/2 h-[500px] bg-gray-300 rounded-2xl"></div>

      {/* Right grid of 4 images */}
      <div className="w-1/2 grid grid-cols-2 gap-4">
        <div className="h-60 bg-gray-300 rounded-2xl"></div>
        <div className="h-60 bg-gray-300 rounded-2xl"></div>
        <div className="h-60 bg-gray-300 rounded-2xl"></div>
        <div className="h-60 bg-gray-300 rounded-2xl"></div>
      </div>
    </div>

    )
}