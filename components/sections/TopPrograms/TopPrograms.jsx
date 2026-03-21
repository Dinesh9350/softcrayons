import React from "react";
import { topProgramsData } from "@/data/topPrograms";
import ProgramsCard from "@/components/ui/ProgramsCard";

const TopPrograms = () => {
  return (
    <section className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col justify-center gap-12 min-h-[calc(100vh-80px)]">
      <div className="text-center lg:max-w-[60%] mx-auto">
        <h3 className="text-4xl md:text-5xl font-bold pb-4">
          Explore Our <span className="text-[#21528F]">Top Programs</span>
        </h3>
        <p className="text-lg text-[#737373]">
          Explore our top programs designed to build your skills and shape your
          future. Choose the right path and start your journey toward success
          today.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 py-2 ">
        {topProgramsData?.map((program) => {
          return (
            <ProgramsCard
              key={program.id}
              title={program.title}
              img={program.img}
            />
          );
        })}
      </div>
      <div className="mx-auto">
        <button className="text-white bg-gradient-to-r from-[#21528F] to-[#10345D] px-4 py-2 rounded-full ">
          Show All Categories
        </button>
      </div>
    </section>
  );
};

export default TopPrograms;
