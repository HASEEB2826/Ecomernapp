import React, { useContext, useState } from "react";
import { assets } from "../../public/assets/frontend_assets/assets";
import { Link, NavLink } from "react-router-dom";
import { shopContext } from "../shopContext/shopContext";

export const Navbar = () => {
  const [menu, setMenu] = useState(false);
  const {
    Cartcount,
    token,
    setToken,
    search,
    setSearch,
    showSearch,
    setshowSearch,
  } = useContext(shopContext);

  const handelremovetoken = () => {
    setToken("");
    localStorage.removeItem("token");
  };

  return (
    <div className="flex justify-between items-center py-5">
      <img src={assets.logo} className="w-32 sm:w-36" alt="" />

      <ul className="hidden sm:flex gap-5 uppercase text-sm text-gray-700">
        <NavLink className={"flex flex-col gap-1 items-center"} to={"/"}>
          <p>Home</p>
          <hr className="bg-[#414141] w-8 h-[1.5px] hidden" />
        </NavLink>
        <NavLink
          className={"flex flex-col gap-1 items-center"}
          to={"/collection"}
        >
          <p>Collection</p>
          <hr className="bg-[#414141] w-8 h-[1.5px] hidden" />
        </NavLink>
        <NavLink className={"flex flex-col gap-1 items-center"} to={"/about"}>
          <p>About</p>
          <hr className="bg-[#414141] w-8 h-[1.5px] hidden" />
        </NavLink>
        <NavLink className={"flex flex-col gap-1 items-center"} to={"/contact"}>
          <p>Contact</p>
          <hr className="bg-[#414141] w-8 h-[1.5px] hidden" />
        </NavLink>
      </ul>

      <div className="flex items-center gap-6">
        <img
          onClick={() => setshowSearch(true)}
          src={assets.search_icon}
          className="w-5"
          alt=""
        />

        <div className="relative group">
          <Link to={"/login"}>
            <img
              src={assets.profile_icon}
              className="w-5 cursor-pointer"
              title="Login"
              alt=""
            />
          </Link>
          {token === "" ? (
            ""
          ) : (
            <div className="absolute dropdown-menu py-4 right-0 translate-y-5 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all ease-in-out">
              <div className="bg-slate-300 py-4 w-36 flex flex-col gap-2 items-center shadow-md rounded-md border border-gray-600 text-gray-500">
                <p
                  onClick={handelremovetoken}
                  className="hover:text-black cursor-pointer"
                >
                  Logout
                </p>
                <p className="hover:text-black cursor-pointer">Orders</p>
                <p className="hover:text-black cursor-pointer">Home</p>
              </div>
            </div>
          )}
        </div>

        <Link className="relative" to={"/cart"}>
          <img src={assets.cart_icon} className="w-5" alt="" />
          <p className="absolute right-[-5px] bottom-[-5px] bg-slate-600 text-white w-4 leading-4 aspect-square hover:animate-bounce rounded-full text-[8px] text-center">
            {Cartcount()}
          </p>
        </Link>

        <img
          src={assets.menu_icon}
          className="h-4 cursor-pointer sm:hidden"
          onClick={() => setMenu(true)}
          alt=""
        />

        <div
          className={`absolute top-0 right-0 overflow-hidden bottom-0 bg-slate-600 shadow-xl shadow-slate-700 transition-all ease-in-out ${
            menu === true ? "w-[350px]" : "w-0"
          }`}
        >
          <div className="flex flex-col py-5 ">
            <div className="flex justify-between mx-8">
              <img src={assets.logo} className="w-32" alt="" />

              <div
                onClick={() => setMenu(false)}
                className="flex items-center gap-2 cursor-pointer"
              >
                <img
                  src={assets.dropdown_icon}
                  alt=""
                  className="rotate-180 h-4"
                />
                <p className="text-white">Back</p>
              </div>
            </div>

            <div className="flex flex-col gap-10 mt-40 text-xl">
              <NavLink
                onClick={() => setMenu(false)}
                className={"w-full py-2 text-center"}
                to={"/"}
              >
                <p>Home</p>
              </NavLink>
              <NavLink
                onClick={() => setMenu(false)}
                className={"w-full py-2 text-center"}
                to={"/collection"}
              >
                <p>Collection</p>
              </NavLink>
              <NavLink
                onClick={() => setMenu(false)}
                className={"w-full py-2 text-center"}
                to={"/about"}
              >
                <p>About</p>
              </NavLink>
              <NavLink
                onClick={() => setMenu(false)}
                className={"w-full py-2 text-center"}
                to={"/contact"}
              >
                <p>Contact</p>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
