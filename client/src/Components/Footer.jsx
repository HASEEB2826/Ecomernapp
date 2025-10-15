import React from "react";
import { assets } from "../../public/assets/frontend_assets/assets";

export const Footer = () => {
  return (
    <div>
      <div className="flex flex-col gap-16 my-10 sm:grid grid-cols-[3fr_1fr_1fr]">
        <div>
          <img src={assets.logo} className="sm:w-36 w-32 mb-5" alt="" />
          <p className="w-full sm:w-3/4 text-gray-700 text-start">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nihil
            architecto laborum, accusamus unde sint minima! Est temporibus,
            aspernatur suscipit assumenda incidunt modi alias, itaque rerum,
            ipsam nesciunt perspiciatis. Id aliquam, officiis dolor cumque
            dolorum enim.
          </p>
        </div>

        <div>
          <p className="text-xl font-semibold uppercase mb-5">company</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Collection</li>
          </ul>
        </div>

        <div>
          <p className="text-xl font-semibold uppercase mb-5">get in touch</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>+00 123 456 789 00</li>
            <li>forevercompany@gmail.com</li>
          </ul>
        </div>
      </div>

      <div>
        <p className="w-full text-center text-lg text-gray-600">
          All &copy; Copyrights reserved by forever company
        </p>
      </div>
    </div>
  );
};
