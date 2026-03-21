import React from "react";
import PlacementCard from "@/components/ui/PlacementCard";

const placementData = [
  {
    id: 1,
    name: "Rohit Sharma",
    course: "Full Stack Web Devel...",
    package: 12,
    company: "Infosys",
    position: "Software Engineer",
    image: "/images/placement/1.svg",
  },
  {
    id: 2,
    name: "Meera Krishnan",
    course: "Data Science & ML",
    package: 15,
    company: "Amazon",
    position: "Data Analyst",
    image: "/images/placement/2.svg",
  },
  {
    id: 3,
    name: "Arjun Nair",
    course: "AWS Solutions Archit...",
    package: 18,
    company: "TCS",
    position: "Cloud Architect",
    image: "/images/placement/3.svg",
  },
  {
    id: 4,
    name: "Karan Malhotra",
    course: "DevOps & CI/CD",
    package: 14,
    company: "Accenture",
    position: "DevOps Engineer",
    image: "/images/placement/4.svg",
  },
];

const Placement = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Students <span className="text-[#F97415]">Placed</span> Successfully
          </h2>
          <p className="text-lg text-[#737373] max-w-2xl mx-auto">
            Join thousands of students who landed their dream jobs at top
            companies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {placementData.map((student) => (
            <PlacementCard key={student.id} {...student} />
          ))}
        </div>

        <div className="text-center ">
          <button className=" px-4 py-2 rounded-full border-1 border-[#FFAF87] ">
            Explore All Articles
          </button>
        </div>
      </div>
    </section>
  );
};

export default Placement;
