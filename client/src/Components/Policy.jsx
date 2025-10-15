import React from "react";
import { assets } from "../../public/assets/frontend_assets/assets";

export const Policy = () => {
  return (
    <div className="flex flex-col text-center gap-16 sm:flex-row sm:justify-around sm:gap-0 my-20 ">
      <div>
        <img src={assets.exchange_icon} className="w-12 mx-auto" alt="" />
        <p className="text-sm font-semibold py-2">
          Lorem ipsum dolor sit amet.
        </p>
        <p className="text-xs text-gray-600">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
      <div>
        <img src={assets.support_img} className="w-12 mx-auto" alt="" />
        <p className="text-sm font-semibold py-2">
          Lorem ipsum dolor sit amet.
        </p>
        <p className="text-xs text-gray-600">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
      <div>
        <img src={assets.quality_icon} className="w-12 mx-auto" alt="" />
        <p className="text-sm font-semibold py-2">
          Lorem ipsum dolor sit amet.
        </p>
        <p className="text-xs text-gray-600">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
    </div>
  );
};
