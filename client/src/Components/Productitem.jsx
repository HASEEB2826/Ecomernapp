import React from "react";
import { Link } from "react-router-dom";

export const Productitem = ({ id, image, name, price }) => {
  return (
    <Link to={`/product/${id}`}>
      <div className="overflow-auto relative hover:translate-y-[-10px] transition-all ease-in-out">
        <img
          src={image[0]}
          className="opacity-100 hover:opacity-0 transition-all ease-in-out"
          alt=""
        />

        <img
          src={image[1]}
          className="absolute top-0 opacity-0 hover:opacity-100 transition-all ease-in-out"
          alt=""
        />

        <p className="text-sm py-2 text-gray-700 truncate">{name}</p>
        <p className="text-lg font-semibold">${price}</p>
      </div>
    </Link>
  );
};
