import React from "react";

const Day0 = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-gradient-to-br from-[#b3d5d0] to-[#c5e1dd]">
      <div className="relative w-full max-w-[1200px]">
        <div className="absolute left-0 top-0 text-[220px] leading-[1] text-[#7a9b96] font-thunder tracking-[-0.12em] -translate-y-2 z-10">
          Day 0
        </div>

        <div className="relative z-20 ml-[520px]">
          <h1 className="text-[56px] leading-[1] text-[#16322f] font-thunder">
            Inauguration & Movie night
          </h1>
          <p className="mt-6 max-w-[520px] italic text-[20px] leading-[1.8] font-serif text-[#111]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
            enim ad minim veniam
          </p>
        </div>
      </div>
    </div>
  );
};

export default Day0;