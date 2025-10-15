import React from "react";
import { Title } from "../Components/Title";
import { assets } from "../../public/assets/frontend_assets/assets";

export const Contact = () => {
  return (
    <div className="border-t-2 pt-14">
      <div className="text-xl text-center mb-10">
        <Title text1={"CONTACT"} text2={"US"} />
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
        <img
          src={assets.contact_img}
          className="w-full xl:w-[450px] shadow-md border p-2 rounded-md hover:translate-y-[-15px] transition-all ease-in-out"
          alt=""
        />

        <div className="flex flex-col gap-5 items-start text-gray-700"> 
          <b className="font-semibold text-gray-900">Our Store</b>
          <p>
            Lorem, ipsum dolor. <br />
            Lorem ipsum dolor sit amet consectetur.
          </p>
          <p>
            Lorem, ipsum dolor. <br />
            Lorem ipsum dolor sit amet consectetur.
          </p>
          <b className="font-semibold text-gray-900">Carrer at Forever</b>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>

          <button className="border border-gray-400 px-10 py-3 rounded-md hover:bg-slate-100 transition-all ease-in-out">Explore Jobs</button>
        </div>
      </div>
    </div>
  );
};
