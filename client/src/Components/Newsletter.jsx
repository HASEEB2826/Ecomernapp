import React from "react";

export const Newsletter = () => {
  return (
    <div className="text-center">
      <p className="text-xl font-semibold py-2">
        Lorem ipsum dolor sit amet consectetur
      </p>
      <p className="text-gray-600 text-sm">
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Velit adipisci
        placeat voluptates.
      </p>

      <form className="border border-gray-300 w-full sm:w-2/4 mt-4 pl-5 flex items-center mx-auto">
        <input
          type="text"
          placeholder="Enter your email"
          className="w-full flex-1 outline-none bg-transparent"
        />
        <button className="bg-slate-700 text-white px-10 py-4 uppercase text-sm font-semibold hover:bg-slate-400">
          subscribe
        </button>
      </form>
    </div>
  );
};
