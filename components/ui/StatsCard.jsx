import Image from "next/image";
import React from "react";

const StatsCard = ({ topic, stats, img }) => {
  return (
    <div className="flex flex-col gap-2 items-center ">
      <div className="flex justify-center items-center bg-[#F974151A] p-4 rounded-xl">
        <Image src={img} height={30} width={30} alt="stats" />
      </div>
      <h5 className="text-3xl font-extrabold">{stats}</h5>

      <p className="text-sm text-[#737373]">{topic}</p>
    </div>
  );
};

export default StatsCard;
