import { NavLink } from "react-router-dom";
import { assets } from "../assets/admin_assets/assets";

export const Sidebar = () => {
  return (
    <div className="min-h-screen border-r-2 w-[20%]">
      <div className="flex flex-col gap-3 pt-10 pl-[20%]">
        <NavLink
          to={"/add"}
          className={
            "flex items-center gap-2 border border-gray-300 px-5 py-2 rounded-md border-r-0"
          }
        >
          <img src={assets.add_icon} className="w-4 sm:w-5" alt="" />
          <p className="hidden md:block">Add</p>
        </NavLink>
        <NavLink
          to={"/list"}
          className={
            "flex items-center gap-2 border border-gray-300 px-5 py-2 rounded-md border-r-0"
          }
        >
          <img src={assets.order_icon} className="w-4 sm:w-5" alt="" />
          <p className="hidden md:block">List</p>
        </NavLink>
        <NavLink
          to={"/orders"}
          className={
            "flex items-center gap-2 border border-gray-300 px-5 py-2 rounded-md border-r-0"
          }
        >
          <img src={assets.order_icon} className="w-4 sm:w-5" alt="" />
          <p className="hidden md:block">Orders</p>
        </NavLink>
      </div>
    </div>
  );
};
