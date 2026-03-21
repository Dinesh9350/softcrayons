import React from "react";
import { statsData } from "@/data/stats";
import StatsCard from "@/components/ui/StatsCard";

const Stats = () => {
  return (
    <section className="bg-[#F5F5F54D]">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10  py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 ">
          {statsData?.map((s) => {
            return <StatsCard key={s.id} {...s} />;
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
