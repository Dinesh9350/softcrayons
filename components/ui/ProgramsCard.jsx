import Image from "next/image";
import React from "react";

const ProgramsCard = ({ title, img }) => {
  return (
    <div className=" p-2 bg-gray-50 rounded-2xl flex gap-4 items-center hover:shadow-lg transition-shadow duration-300 ">
      <Image
        className="rounded-xl"
        src={img}
        width={75}
        height={75}
        alt="ProgramsCard"
        loading="lazy"
      />
      <p className="">{title}</p>
    </div>
  );
};

export default ProgramsCard;
