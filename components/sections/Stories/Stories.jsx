// components/sections/Stories.jsx
"use client";

import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import StoryCard from "@/components/ui/StoryCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const tabs = [
  { id: "testimonials", label: "Testimonials" },
  { id: "video", label: "Video Reviews" },
  { id: "audio", label: "Audio Reviews" },
];

const testimonials = [
  {
    id: 1,
    quote:
      "The Python and Data Science course exceeded my expectations. The hands-on projects and real-world examples made learning so much easier. Highly recommended!",
    name: "Priya Patel",
    role: "SoftCrayons Alumni",
    image: "/images/story/testimonial1.svg",
    rating: 5,
  },
  {
    id: 2,
    quote:
      "The DevOps course was exactly what I needed to advance my career. I learned Docker, Kubernetes, and CI/CD in depth. Worth every penny!",
    name: "Vikram Singh",
    role: "SoftCrayons Alumni",
    image: "/images/story/testimonial2.svg",
    rating: 5,
  },
  {
    id: 3,
    quote:
      "From a non-IT background to a software developer - SoftCrayons made it possible. The structured curriculum and mentor support were game-changers.",
    name: "Rajesh Kumar",
    role: "SoftCrayons Alumni",
    image: "/images/story/testimonial3.svg",
    rating: 5,
  },
  {
    id: 4,
    quote:
      "The Python and Data Science course exceeded my expectations. The hands-on projects and real-world examples made learning so much easier. Highly recommended!",
    name: "Priya Patel",
    role: "SoftCrayons Alumni",
    image: "/images/story/testimonial1.svg",
    rating: 5,
  },
  {
    id: 5,
    quote:
      "The DevOps course was exactly what I needed to advance my career. I learned Docker, Kubernetes, and CI/CD in depth. Worth every penny!",
    name: "Vikram Singh",
    role: "SoftCrayons Alumni",
    image: "/images/story/testimonial2.svg",
    rating: 5,
  },
  {
    id: 6,
    quote:
      "From a non-IT background to a software developer - SoftCrayons made it possible. The structured curriculum and mentor support were game-changers.",
    name: "Rajesh Kumar",
    role: "SoftCrayons Alumni",
    image: "/images/story/testimonial3.svg",
    rating: 5,
  },
];

const Stories = () => {
  const [activeTab, setActiveTab] = useState("testimonials");

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Success <span className="text-[#F97415]">Stories</span>
          </h2>
          <p className="text-lg text-[#737373] max-w-2xl mx-auto">
            Hear from our alumni who transformed their careers with SoftCrayons.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center">
          <div className="relative inline-flex p-1.5 rounded-full bg-[#1e4a7e]">
            <div
              className="absolute top-1.5 bottom-1.5 rounded-full transition-all duration-300 ease-out"
              style={{
                left:
                  activeTab === "testimonials"
                    ? "6px"
                    : activeTab === "video"
                      ? "33.33%"
                      : "66.66%",
                width: "calc(33.33% - 4px)",
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.05) 100%)",
                backdropFilter: "blur(20px) saturate(180%)",
                boxShadow: `
                  inset 0 1px 1px rgba(255,255,255,0.6),
                  inset 0 -1px 1px rgba(0,0,0,0.1),
                  0 4px 20px rgba(0,0,0,0.3),
                  0 0 40px rgba(100,150,255,0.2)
                `,
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            />
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative z-10 px-3 md:px-6 py-2.5 rounded-full text-xs md:text-sm font-bold transition-colors duration-300 min-w-[60px] md:min-w-[120px] ${
                  activeTab === tab.id
                    ? "text-white"
                    : "text-white/60 hover:text-white/80"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Navigation Buttons */}
        <div className="flex justify-end gap-2 mb-6">
          <button className="swiper-button-prev-custom w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <button className="swiper-button-next-custom w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          navigation={{
            prevEl: ".swiper-button-prev-custom",
            nextEl: ".swiper-button-next-custom",
          }}
          // pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="mb-12"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <StoryCard {...testimonial} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* View All Button */}
        <div className="text-center">
          <button className="inline-flex items-center px-8 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-full hover:border-[#F97415] hover:text-[#F97415] transition-all duration-300">
            View All Testimonials
          </button>
        </div>
      </div>
    </section>
  );
};

export default Stories;
