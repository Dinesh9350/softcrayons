// components/ui/TestimonialCard.jsx
import Image from "next/image";
import React from "react";
import { Star, Quote } from "lucide-react";

const StoryCard = ({ quote, name, role, image, rating = 5 }) => {
  return (
    <div className="bg-[#FAFAFA] border border-[#E5E5E5] rounded-2xl p-6 relative hover:shadow-lg transition-shadow duration-300 ">
      <div className="absolute top-6 right-6 text-gray-200">
        <Quote className="w-10 h-10 fill-current" />
      </div>

      <div className="flex gap-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-[#F97415] text-[#F97415]" />
        ))}
      </div>

      <p className="text-gray-700 text-base leading-relaxed mb-6 relative z-10 min-h-[8rem]">
        "{quote}"
      </p>

      <div className="flex items-center gap-3">
        <div className="relative w-12 h-12 rounded-full overflow-hidden">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
            loading="lazy"
          />
        </div>
        <div>
          <h4 className="font-semibold text-gray-900">{name}</h4>
          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default StoryCard;