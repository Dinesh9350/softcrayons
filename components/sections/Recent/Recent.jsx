"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { recentData } from "@/data/recent";
import RecentCard from "@/components/ui/RecentCard";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Recent = () => {
  return (
    <section className="relative bg-[#E5EBFB33] py-12 md:py-16">
      <Image
        className="absolute top-[45%] left-0 pointer-events-none"
        src="/images/recent/recentBg.svg"
        width={100}
        height={100}
        alt="recentbg"
        loading="lazy"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center ">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Our Student <span className="text-[#F97415]">Recent Placed</span>
          </h2>
          <p className="text-lg text-[#737373] max-w-3xl mx-auto">
            Our students are landing roles in top companies across industries.
            Their dedication and strong foundation drive real success—and we're
            proud to power their journey forward.
          </p>
        </div>

        <div className="flex justify-end gap-2 mb-6">
          <button className="swiper-button-prev-recent w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center hover:bg-gray-50 transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button className="swiper-button-next-recent w-10 h-10 rounded-full border border-gray-300 bg-white flex items-center justify-center hover:bg-gray-50 transition-colors">
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          navigation={{
            prevEl: ".swiper-button-prev-recent",
            nextEl: ".swiper-button-next-recent",
          }}
          // pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          className="mb-8"
        >
          {recentData?.map((recent) => (
            <SwiperSlide key={recent.id}>
              <RecentCard
                name={recent.name}
                desciption={recent.desciption}
                companyImg={recent.companyImg}
                role={recent.role}
                avatar={recent.avatar}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="w-full text-center pt-8">
          <button className="px-6 py-3 rounded-full border-2 border-[#FFAF87] text-gray-700 font-medium hover:bg-[#FFAF87] hover:text-white transition-all duration-300">
            Explore All Success Stories
          </button>
        </div>
      </div>
    </section>
  );
};

export default Recent;
