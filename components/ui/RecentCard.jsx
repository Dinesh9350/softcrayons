import Image from "next/image";
import React from "react";

const RecentCard = ({ name, desciption, companyImg, role, avatar }) => {
  return (
    <div className="bg-[#FFFFFF] rounded-b-2xl ">
      <div className="hover:shadow-lg transition-all duration-300 group rounded-b-2xl ">
        <Image
          className="z-0 w-full rounded-t-xl"
          src={"/images/recent/recentCardBg.svg"}
          width={150}
          height={150}
          alt="scLogo"
          loading="lazy"
        />
        <div className="p-4 flex flex-col items-center gap-2">
          <div>
            <Image
              className="z-10"
              src={avatar}
              width={50}
              height={50}
              alt="avatar"
              loading="lazy"
            />
          </div>
          <div className="text-center">
            <p className="font-semibold">{name}</p>
            <p className="text-sm text-[#625F68]">{desciption}</p>
          </div>
        </div>
        <div className="flex items-center justify-between p-2 border-t border-gray-100   ">
          <div className="rounded-b-2xl">
            <Image
              src={"/images/recent/scLogo.svg"}
              width={120}
              height={120}
              alt="scLogo"
              loading="lazy"
            />
          </div>
          <div>
            <Image
              src={"/images/recent/arrow.svg"}
              width={20}
              height={20}
              alt="arrow"
              loading="lazy"
            />
          </div>
          <div>
            <Image
              src={companyImg}
              width={100}
              height={100}
              alt="companyImg"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentCard;
