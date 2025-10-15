import React from "react";
import { assets } from "../assets/admin_assets/assets";

export const Navbar = ({ setToken }) => {
  return (
    <div className="flex items-center justify-between mx-[5vw] py-5">
      <img src={assets.logo} className="w-[max(10%,80px)]" alt="" />

      <button
        onClick={() => setToken("")}
        className="bg-slate-600 text-white px-10 sm:px-16 py-2 rounded-md shadow-md hover:bg-slate-500"
      >
        Logout
      </button>
    </div>
  );
};
