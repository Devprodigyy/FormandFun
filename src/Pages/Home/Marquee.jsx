import React from "react";

const Marquee = () => {
  return (
    <section className="px-3 mt-10 overflow-x-hidden">
      <h1 className="text-[14vw] p-0">Work</h1>
      <div className="text-[#8080804b] marquee w-[100%] overflow-x-auto scrollbar-hide ">
        <div className="text-[10vh] flex gap-[100px] whitespace-nowrap">
          <span> IMMERSIVE </span>
          <span>BRAND </span>
          <span>DIGITAL</span>
          <span>EXPERIENTIAL</span>
          <span>MOTION</span>
          <span>SPATIAL</span>
          <span>VR</span>
          <span>GEN-AI</span>
          <span>AR</span>
          <span>GAMING</span>
          <span>VIRTUAL-FASHION</span>
        </div>
      </div>
    </section>
  );
};

export default Marquee;
