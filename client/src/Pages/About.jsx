import React from "react";
import { Title } from "../Components/Title";
import { assets } from "../../public/assets/frontend_assets/assets";

export const About = () => {
  return (
    <div className="border-t-2 pt-14">
      <div className="text-xl text-center mb-10">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      <div className="flex flex-col xl:flex-row gap-8 items-center">
        <img
          src={assets.about_img}
          className="w-full xl:w-[450px] shadow-md border p-2 rounded-md hover:translate-y-[-15px] transition-all ease-in-out"
          alt=""
        />

        <div className="flex flex-col gap-8 text-gray-700 text-sm xl:text-md">
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Beatae
            mollitia libero reiciendis! Possimus dolore quisquam et
            reprehenderit aut provident quos neque, sunt, sequi saepe rem ullam.
            Autem pariatur mollitia tempora?
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Beatae
            mollitia libero reiciendis! Possimus dolore quisquam et
            reprehenderit aut provident quos neque, sunt, sequi saepe rem ullam.
            Autem pariatur mollitia tempora?
          </p>

          <b className="font-semibold text-gray-900">Mission</b>
          <p className="font-semibold">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Beatae
            mollitia libero reiciendis! Possimus dolore quisquam et
            reprehenderit aut provident quos neque, sunt, sequi saepe rem ullam.
            Autem pariatur mollitia tempora?
          </p>
        </div>
      </div>

      <div className="my-20">
        <div className="mb-5">
          <Title text1={"WHY"} text2={"CHOSEUS"} />
        </div>

        <div className="flex flex-col xl:flex-row items-center gap-0">
          <div className="border border-gray-600 flex flex-col gap-4 px-12 sm:px-16 py-9 sm:py-12">
            <p className="font-semibold text-sm">
              Lorem ipsum dolor sit amet consectetur.
            </p>
            <p className="text-xs text-gray-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis,
              nulla, dignissimos error ut quis unde mollitia fugiat est beatae
              alias ducimus ex eius quas repellat?
            </p>
          </div>
          <div className="border border-gray-600 flex flex-col gap-4 px-12 sm:px-16 py-9 sm:py-12">
            <p className="font-semibold text-sm">
              Lorem ipsum dolor sit amet consectetur.
            </p>
            <p className="text-xs text-gray-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis,
              nulla, dignissimos error ut quis unde mollitia fugiat est beatae
              alias ducimus ex eius quas repellat?
            </p>
          </div>
          <div className="border border-gray-600 flex flex-col gap-4 px-12 sm:px-16 py-9 sm:py-12">
            <p className="font-semibold text-sm">
              Lorem ipsum dolor sit amet consectetur.
            </p>
            <p className="text-xs text-gray-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Facilis,
              nulla, dignissimos error ut quis unde mollitia fugiat est beatae
              alias ducimus ex eius quas repellat?
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
