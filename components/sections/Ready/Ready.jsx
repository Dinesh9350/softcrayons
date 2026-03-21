import React from "react";

const Ready = () => {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden  ">
      {/* Background with gradient and blur effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-blue-50" />

      {/* Orange blur blob - top left */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-200/100 rounded-full blur-3xl" />

      {/* Blue blur blob - bottom right */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-200/100 rounded-full blur-3xl" />

      {/* Additional subtle blobs for depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-100/30 rounded-full blur-3xl" />
      <div className="relative z-10  max-w-screen-sm mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col items-center gap-6 text-center">
        <div className="text-[#F97415] bg-[#F9741533] px-3 py-1 rounded-full border-1 border-[#F97415]">
          Limited Seats Available
        </div>
        <h3 className="text-5xl font-extrabold">
          Ready to <span className="text-[#F97415] ">Level Up</span> Your
          Career?
        </h3>
        <p className="text-[#737373] text-lg">
          Join thousands of developers who have transformed their careers with
          our industry-focused curriculum and expert mentorship.
        </p>
        <div className="text-white bg-[#10345D] px-4 py-2 rounded-full ">
          Start Your Journey {">"}
        </div>
        <div className="text-[#737373] flex gap-8">
          <p>✓ Free trial</p>
          <p>✓ Free consultation</p>
          <p>✓ 100% satisfaction guarantee</p>
        </div>
      </div>
    </section>
  );
};

export default Ready;
