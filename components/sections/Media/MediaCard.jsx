import Image from "next/image";
import React from "react";

const MediaCard = ({ title, img }) => {
  return (
    <div className="h-full flex flex-col items-center text-center rounded-lg  p-2 bg-[#F9FAFB] hover:shadow-lg transition-shadow duration-300">
      <div className="w-full flex justify-center items-center h-20 bg-white">
        <Image
          src={img}
          alt={"media"}
          width={100}
          height={100}
          className="object-contain"
          
        />
      </div>

      <p className=" text-sm text-gray-700 font-bold  p-4 ">{title}</p>
    </div>
  );
};

export default MediaCard;
