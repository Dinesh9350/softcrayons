import Image from "next/image";
import React from "react";
import { Clock, ArrowRight } from "lucide-react";

const KnowledgeCard = ({
  image,
  category,
  readTime,
  title,
  subtitle,
  author,
  authorImage,
}) => {
  return (
    <article className="bg-white border border-[#E5E5E5] rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300 group">
      <div className="relative overflow-hidden">
        <Image
          src={image}
          alt={title}
          width={500}
          height={500}
          className="object-cover transition-transform duration-500"
          loading="lazy"
        />
        {/* <span className="absolute top-4 left-4 bg-[#F97415] text-white text-xs font-medium px-3 py-1 rounded-full">
          {category}
        </span> */}
      </div>

      <div className="p-5">
        <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-3">
          <Clock className="w-4 h-4" />
          <span>{readTime} min read</span>
        </div>

        <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1">
          {title}
        </h3>
        {subtitle && (
          <p className="text-sm text-gray-500 mb-4 line-clamp-1">{subtitle}</p>
        )}

        <div className="border-t border-gray-200 my-4" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative w-8 h-8 rounded-full overflow-hidden">
              <Image
                src={authorImage}
                alt={author}
                fill
                className="object-cover"
                loading="lazy"
              />
            </div>
            <span className="text-sm text-gray-600">{author}</span>
          </div>

          <button className="inline-flex items-center gap-1 text-[#F97415] text-sm font-medium hover:gap-2 transition-all duration-300">
            Read More
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
};

export default KnowledgeCard;
