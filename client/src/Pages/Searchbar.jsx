import React, { useContext, useEffect, useState } from "react";
import { assets } from "../../public/assets/frontend_assets/assets";
import { shopContext } from "../shopContext/shopContext";
import { useLocation } from "react-router-dom";

export const Searchbar = () => {
  const { search, setSearch, showSearch, setshowSearch } =
    useContext(shopContext);

  const [visible, setVisible] = useState(false);

  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes("/collection")) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location]);

  return showSearch && visible ? (
    <div className="border-t border-b bg-slate-50 text-center">
      <div className="inline-flex items-center justify-center border border-gray-300 rounded-full w-3/4 sm:w-1/2 px-5 py-2 my-5 mx-3">
        <input
          type="text"
          placeholder="Search..."
          className="outline-none w-full bg-inherit text-sm"
          onChange={(e) => setSearch(e.target.value)}
          value={search}
        />

        <img src={assets.search_icon} className="w-4" alt="" />
      </div>

      <img
        src={assets.cross_icon}
        className="inline w-3 cursor-pointer"
        onClick={() => setshowSearch(false)}
        alt=""
      />
    </div>
  ) : null;
};
