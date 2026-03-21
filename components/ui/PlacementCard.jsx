// components/ui/PlacementCard.jsx
import Image from "next/image";
import React from "react";
import { Building2 } from "lucide-react";

const PlacementCard = ({
  name,
  role,
  package: pkg,
  course,
  company,
  position,
  image,
}) => {
  return (
    <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-2xl p-5 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center gap-4 mb-4">
        <div className="relative w-14 h-14 rounded-full overflow-hidden">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
            loading="lazy"
          />
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-gray-900 text-base truncate">
            {name}
          </h4>
          <div className="flex items-center gap-1.5 text-sm text-gray-500">
            <svg
              className="w-8 h-8 text-orange-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0z" />
            </svg>
            <span className="truncate text-xs">{course}</span>
          </div>
        </div>

        <span className="bg-[#1e3a5f] text-white text-xs font-semibold px-3 py-1.5 rounded-full flex-shrink-0">
          {pkg} LPA
        </span>
      </div>

      <div className="flex  items-center gap-3 pt-3 bg-gray-100 p-2 rounded-2xl">
        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
          <Building2 className="w-5 h-5 text-orange-500" />
        </div>
        <div>
          <p className="font-medium text-gray-900 text-sm">{company}</p>
          <p className="text-xs text-gray-500">{position}</p>
        </div>
      </div>
    </div>
  );
};

export default PlacementCard;
