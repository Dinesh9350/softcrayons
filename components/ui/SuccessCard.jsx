// components/ui/SuccessCard.jsx
import Image from "next/image";
import React from "react";

const SuccessCard = ({
  title,
  desc,
  icon,
  tagColor = "bg-blue-100 text-blue-700",
}) => {
  return (
    <div className="border border-gray-200 bg-gray-50 rounded-3xl px-6 py-4 flex flex-col gap-2 hover:shadow-lg transition-shadow duration-300 ">
      <Image
        src={icon}
        width={48}
        height={48}
        alt={title}
        loading="lazy"
        className="w-12 h-12"
      />
      <span
        className={`inline-flex self-start px-4 py-1.5 rounded-full text-xs font-medium ${tagColor}`}
      >
        {title}
      </span>
      <p className="text-[#737373] text-xs leading-relaxed text-left">{desc}</p>
    </div>
  );
};

export default SuccessCard;
