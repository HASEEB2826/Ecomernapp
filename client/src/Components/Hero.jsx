import React from "react";
import { assets } from "../../public/assets/frontend_assets/assets";

export const Hero = () => {
  return (
    <div className="border shadow-md shadow-slate-400 border-gray-400 flex flex-col sm:flex-row">
      <div className="w-full sm:w-2/4 flex justify-center items-center py-5 sm:py-0">
        <div className="text-[#414141]">
          <div className="flex items-center gap-2">
            <p className="uppercase font-semibold text-sm sm:text-base">
              new bestseller
            </p>
            <p className="bg-[#414141] w-8 sm:w-12 h-[1px]"></p>
          </div>

          <h1 className="text-3xl xl:text-5xl py-2 leading-relaxed">
            New Arrivals
          </h1>

          <div className="flex items-center gap-2">
            <p className="bg-[#414141] w-8 sm:w-12 h-[1px]"></p>
            <p className="uppercase font-semibold text-sm sm:text-base">
              new shopping
            </p>
          </div>
        </div>
      </div>

      <div className="sm:w-2/4 w-full">
        <img src={assets.hero_img} className="" alt="" />
      </div>
    </div>
  );
};
