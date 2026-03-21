import Image from "next/image";
import React from "react";

const CurriculumCard = ({ img, heading, description, duration, level }) => {
  return (
    <div className="bg-[#FAFAFA] border-1 border-gray-100 rounded-2xl hover:shadow-lg transition-all duration-300 group">
      <div>
        <Image
          className="z-0 w-full rounded-t-2xl"
          src={img}
          width={300}
          height={300}
          alt="companyImg"
          loading="lazy"
        />
      </div>
      <div className="p-4 flex flex-col gap-2 bg-[#FAFAFA] rounded-b-2xl">
        <div>
          <div className="flex justify-between items-center text-sm">
            <p className="text-[#737373]">{duration}</p>
            <div className="text-[#E7000B] font-bold bg-[#FB2C3633] border-1 border-[#FB2C364D] py-1 px-2 text-xs rounded-full">
              {" "}
              .ıl {level}
            </div>
          </div>
        </div>
        <h5 className="font-bold">{heading}</h5>
        <p className="text-[#737373] text-sm">{description}</p>
        <button className="px-4 py-2 text-sm border-1 border-gray-200 bg-white rounded-2xl">
          View Course
        </button>
      </div>
    </div>
  );
};

export default CurriculumCard;
