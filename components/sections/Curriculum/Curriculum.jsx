"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { curriculumData } from "@/data/curriculum";
import CurriculumCard from "@/components/ui/CurriculumCard";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Curriculum = () => {
  return (
    <section className="py-12 md:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            Industry-Ready <span className="text-[#F97415]">Curriculum</span>
          </h2>
          <p className="text-lg text-[#737373] max-w-2xl">
            Hands-on courses designed by industry experts to get you job-ready
            in weeks, not years.
          </p>
        </div>

        <div className="flex justify-end gap-2 mb-6">
          <button className="swiper-button-prev-curriculum w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button className="swiper-button-next-curriculum w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          navigation={{
            prevEl: ".swiper-button-prev-curriculum",
            nextEl: ".swiper-button-next-curriculum",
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
          {curriculumData?.map((c) => (
            <SwiperSlide key={c.id}>
              <CurriculumCard {...c} />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="w-full text-center ">
          <button className="text-white bg-gradient-to-r from-[#21528F] to-[#10345D] px-6 py-3 rounded-full font-medium hover:shadow-lg transition-shadow duration-300">
            View All Courses
          </button>
        </div>
      </div>
    </section>
  );
};

export default Curriculum;
