// components/sections/Partner.jsx
import React from "react";
import Image from "next/image";

const partners = [
  { id: 1, name: "Google Cloud", logo: "/images/partner/1.svg" },
  { id: 2, name: "LanguageCert", logo: "/images/partner/2.svg" },
  { id: 3, name: "ITIL", logo: "/images/partner/3.svg" },
  { id: 4, name: "AWS", logo: "/images/partner/4.svg" },
  { id: 5, name: "ACT", logo: "/images/partner/5.svg" },
  { id: 6, name: "Skills for English", logo: "/images/partner/6.svg" },
  { id: 7, name: "Microsoft Academy", logo: "/images/partner/7.svg" },
  { id: 8, name: "Kryterion", logo: "/images/partner/8.svg" },
  { id: 9, name: "Uptron Powertronics", logo: "/images/partner/9.svg" },
];

const Partner = () => {
  return (
    <section className="bg-[#21528F] py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Softcrayons Global Partner's
              </h2>
              <p className="text-white/80 text-lg">
                World-Class Employee Training Solutions
              </p>
            </div>

            <ul className="space-y-3">
              {[
                "Options of Classroom/InHouse/Online Training",
                "Fully Customize Instructor-led training",
                "Flexible Schedule-Build Your Own Schedule",
              ].map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-white/90"
                >
                  <span className="text-[#F97415] mt-1 font-extrabold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button className="bg-[#F97415] hover:bg-[#e86a0f] text-white px-8 py-3.5 rounded-full font-semibold transition-colors duration-300">
              Book Free Demo Class
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="bg-white rounded-lg p-4 flex items-center justify-center h-24 hover:shadow-lg transition-shadow duration-300"
              >
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={500}
                  height={500}
                  className="object-contain max-h-35 w-auto"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partner;
