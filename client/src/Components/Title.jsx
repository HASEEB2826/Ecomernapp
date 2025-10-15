import React from "react";

export const Title = ({ text1, text2 }) => {
  return (
    <div className="inline-flex items-center gap-3">
      <p className="font-semibold text-gray-800">
        {text1} <span className="font-light text-gray-500">{text2}</span>
      </p>
      <p className="bg-[#414114] sm:w-16 w-12 h-[1.5px] sm:h-[2px] "></p>
    </div>
  );
};
