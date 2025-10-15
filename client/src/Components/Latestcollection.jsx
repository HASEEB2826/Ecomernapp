import React, { useContext, useEffect, useState } from "react";
import { Title } from "./Title";
import { shopContext } from "../shopContext/shopContext";
import { Productitem } from "./Productitem";

export const Latestcollection = () => {
  const [latestcol, setLatestcol] = useState([]);
  const { products } = useContext(shopContext);

  useEffect(() => {
    setLatestcol(products.slice(0, 10));
  }, [products]);

  return (
    <div className="my-20">
      <div className="py-10 text-center sm:text-2xl text-lg">
        <Title text1={"LATEST"} text2={"COLLECTION"} />

        <p className="text-gray-600 text-sm mt-2">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Magni
          dignissimos consectetur adipisicing elit. Magni dignissimos
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 gap-y-7">
        {latestcol.map((item, index) => (
          <Productitem
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
            key={index}
          />
        ))}
      </div>
    </div>
  );
};
