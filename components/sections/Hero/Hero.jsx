import Image from "next/image";
import React from "react";
import { JetBrains_Mono } from "next/font/google";

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const technologies = [
  "Digital Marketing",
  "Graphic Designing",
  "UI/UX",
  "data",
  "Java",
  "GenAI Development",
  "AWS",
  "Cloud",
  "CAD Softwares",
];

const studentsImg = [
  "/images/hero/student1.svg",
  "/images/hero/student2.svg",
  "/images/hero/student3.svg",
  "/images/hero/student4.svg",
];

const Hero = () => {
  return (
    <section className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row min-h-[calc(100vh-80px)]">
      <div className="w-full lg:w-[47.5%] flex flex-col justify-center gap-8 ">
        <div>
          <span className=" bg-[#FFE5DD] text-[#F97415] text-sm font-semibold border-1 border-[#FFCAB6] px-3 py-2 rounded-full">
            <span className="font-extrabold">•</span> New Batch Starting Soon
          </span>
        </div>
        <h3 className="text-4xl md:text-6xl/18 font-bold line ">
          <span className="text-[#21528F]">Learn Skills</span> That Actually Get
          You <span className="text-[#FF7900]">Hired!</span>
        </h3>
        <p className="text-lg text-[#737373]">
          At SoftCrayons, education goes far beyond textbooks and theory. We
          focus on practical learning that equips you with real, job-ready
          skills.
        </p>

        <div className="flex flex-col lg:flex-row gap-4 items-center">
          <div>
            <button className="text-white bg-gradient-to-r from-[#21528F] to-[#10345D] px-4 py-2 rounded-full ">
              Book Free Demo Class
            </button>
          </div>
          <div>
            <button className=" px-4 py-2 rounded-full border-1 border-[#FFAF87] ">
              Contact Us
            </button>
          </div>
        </div>
        <div>
          <p className="text-sm text-[#737373] pb-4">
            Technologies you'll master
          </p>
          <div className="flex flex-wrap gap-2">
            {technologies?.map((tech) => {
              return (
                <span
                  key={tech}
                  className={`${jetbrains.className} bg-[#F5F5F580] border-1 border-[#E6E6E6] p-2 rounded-xl text-xs`}
                >
                  {tech}
                </span>
              );
            })}
          </div>
        </div>
      </div>
      <div className="relative pt-10 lg:pt-0 mt-auto  mb-10 w-full lg:w-[5%] h-[2rem]  flex justify-center">
        <span className="asolute left-0 w-3 h-full border-2 border-gray-300 rounded-full flex justify-center overflow-hidden animate-move-vertical px-[7px]">
          <span className="absolute top-1 w-[3px] h-[6px] bg-gray-300 rounded-full animate-scan-color"></span>
        </span>
      </div>
      <div className="pt-5 lg:pt-0 w-full lg:w-[47.5%] relative flex justify-center">
        <Image
          src="/images/hero/hero.svg"
          width={450}
          height={410}
          alt="hero"
          className="relative z-10 "
          loading="lazy"
        />

        <div className="absolute bottom-0 lg:bottom-26 left-1/2 -translate-x-1/2 bg-white shadow-lg rounded-xl px-6 py-2 flex items-center gap-2 z-20 ">
          ⭐
          <p className="text-[#0069AB] font-semibold text-sm ">
            100% Placement Assistance
          </p>
        </div>

        <div className="hidden md:block absolute right-[26%] top-[50%] translate-x-1/2 bg-white border border-[#95DDFF] shadow-xl rounded-lg px-4 py-3 z-20">
          <div className="flex items-center ">
            {studentsImg.map((img, i) => (
              <div
                key={i}
                className={`w-10 h-10 rounded-full overflow-hidden border-2 border-white ${
                  i !== 0 ? "-ml-2" : ""
                }`}
              >
                <Image
                  src={img}
                  alt="user"
                  width={40}
                  height={40}
                  className="object-cover"
                />
              </div>
            ))}
            <span className="ml-2 text-sm font-semibold text-gray-700">
              5000<span className="text-[#334c59]">+</span>
            </span>
          </div>
          <p className="text-[#00A4F4] font-semibold text-sm ">Happy Student</p>

          <div className="flex items-center gap-2">
            ⭐⭐⭐⭐⭐
            <span className="text-xs text-gray-500">(4.8 Stars)</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
