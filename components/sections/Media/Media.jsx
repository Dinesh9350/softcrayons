import React from "react";
import MediaCard from "./MediaCard";
import { mediaData } from "@/data/media";

const Media = () => {
  return (
    <section className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-20 ">
      <h2 className="text-2xl md:text-3xl font-bold text-[#21528F] mb-2 text-center pb-5">
        Media <span className="text-[#FF7900]">Presence</span>
      </h2>
      <div className="w-full grid grid-cols-1 md:grid-cols-2  lg:grid-cols-4 gap-6">
        {mediaData?.map((media) => {
          return <MediaCard key={media.id} {...media} />;
        })}
      </div>
    </section>
  );
};

export default Media;
