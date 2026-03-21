import React from "react";
import { successData } from "@/data/success";
import SuccessCard from "@/components/ui/SuccessCard";

const Success = () => {
  const row1 = successData.slice(0, 2);
  const row2 = successData.slice(2, 5);
  const row3 = successData.slice(5, 7);

  return (
    <section className="bg-[#F5F5F54D]">
      <div className="py-20 max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center flex flex-col gap-12 ">
        <div>
          <h3 className="text-4xl md:text-5xl font-bold pb-4">
            Built for Your <span className="text-[#F97415]">Success</span>
          </h3>
          <p className="text-lg text-[#737373]">
            We don't just teach, we provide an environment designed for your
            growth. With real-world projects, personalized mentorship, and an
            active community,we are fully committed to your success.
          </p>
        </div>
        <div>
          <div className="grid grid-cols-6 gap-6">
            {row1.map((success) => (
              <div key={success.id} className="col-span-6 md:col-span-3">
                <SuccessCard {...success} />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-12 gap-6 py-6">
            {row2.map((success, index) => (
              <div
                key={success.id}
                className={
                  index === 0
                    ? "col-span-12 md:col-span-3"
                    : index === 1
                      ? "col-span-12 md:col-span-5"
                      : "col-span-12 md:col-span-4"
                }
              >
                <SuccessCard {...success} />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-6 gap-6">
            {row3.map((success) => (
              <div key={success.id} className="col-span-6 md:col-span-3">
                <SuccessCard {...success} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Success;
