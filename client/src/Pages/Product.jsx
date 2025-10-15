import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { shopContext } from "../shopContext/shopContext";
import { assets } from "../../public/assets/frontend_assets/assets";
import { Relatedproducts } from "../Components/Relatedproducts";

export const Product = () => {
  const { productId } = useParams();
  const { products, Addtocart } = useContext(shopContext);
  const [productData, setproductData] = useState(false);
  const [image, setimage] = useState("");
  const [size, setsize] = useState("");

  useEffect(() => {
    products.filter((product) => {
      if (product._id === productId) {
        setproductData(product);
        setimage(product.image[0]);
        return null;
      }
    });
  }, [productId]);

  return productData ? (
    <div className="border-t-2 pt-10 transition-opacity opacity-100 duration-300">
      <div className="flex flex-col sm:flex-row gap-10">
        {/* Image section */}

        <div className="flex flex-1 flex-col-reverse sm:flex-row gap-4">
          <div className="flex sm:flex-col sm:justify-normal justify-between sm:w-[18.8%] w-full overflow-x-hidden ">
            {productData.image.map((item, index) => (
              <img
                src={item}
                key={index}
                className="sm:w-full w-[22%] cursor-pointer sm:mb-2 flex flex-shrink-0"
                onClick={() => setimage(item)}
              />
            ))}
          </div>
          <div className="sm:w-[80%] w-full">
            <img src={image} className="w-full h-auto" alt="" />
          </div>
        </div>

        {/* text Section */}

        <div className="flex-1">
          <p className="text-3xl font-semibold mb-2">{productData.name}</p>

          <div className="flex items-center mb-4">
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_icon} alt="" />
            <img src={assets.star_dull_icon} alt="" />
            <sup className="font-semibold">(122)</sup>
          </div>

          <p className="text-4xl font-semibold mb-5">${productData.price}</p>

          <p className="font-extralight w-full sm:w-3/4 mb-5">
            {productData.description}
          </p>

          <div className="mb-8">
            <p className="font-semibold mb-2">Select size</p>

            <div className="flex items-center gap-5">
              {productData.sizes.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setsize(item)}
                  className={`${
                    size === item ? "bg-slate-600" : "bg-slate-400"
                  } text-white px-4 py-2 rounded-md transition-all`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => Addtocart(productData._id, size)}
            className="bg-slate-800 text-white rounded-md px-16 py-3 hover:shadow-md hover:bg-slate-600 mb-8"
          >
            Add to cart
          </button>

          <div className="text-gray-600 text-lg font-semibold">
            <p>Lorem ipsum dolor sit amet.</p>
            <p>Lorem ipsum dolor sit </p>
            <p>Lorem ipsum dolor </p>
          </div>
        </div>
      </div>

      <div className="my-20">
        <div className="flex items-center gap-0">
          <b className="border border-gray-300 px-8 py-2">Description</b>
          <p className="border border-gray-300 px-8 py-2">Reviews</p>
        </div>
        <div className="border border-gray-300 px-8 py-8 flex flex-col gap-8 text-gray-700 font-semibold">
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Autem
            ducimus cumque alias sunt. Mollitia et sit totam ut? Quos
            reprehenderit nulla error a, incidunt ut aperiam eveniet quidem
            perspiciatis molestias.
          </p>
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Autem
            ducimus cumque alias sunt. Mollitia et sit totam ut? Quos
            reprehenderit nulla error a, incidunt ut aperiam eveniet quidem
            perspiciatis molestias.
          </p>
        </div>
      </div>

      <Relatedproducts
        category={productData.category}
        subCategory={productData.subCategory}
      />
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};
