import React, { useContext, useEffect, useState } from "react";
import { shopContext } from "../shopContext/shopContext";
import { Title } from "../Components/Title";
import { assets } from "../../public/assets/frontend_assets/assets";
import { Totalcart } from "../Components/Totalcart";

export const Cart = () => {
  const { products, cartItem, updateCart, navigate } = useContext(shopContext);
  const [cartData, setcartData] = useState([]);

  useEffect(() => {
    let tempData = [];

    for (let itemId in cartItem) {
      for (let size in cartItem[itemId]) {
        if (cartItem[itemId][size] > 0) {
          tempData.push({
            _id: itemId,
            size: size,
            quantity: cartItem[itemId][size],
          });
        }
      }
    }

    setcartData(tempData);
  }, [cartItem]);

  return (
    <div className="border-t-2 pt-10">
      <div className="text-xl mb-5">
        <Title text1={"MY"} text2={"CART"} />
      </div>

      <div>
        {cartData.map((item) => {
          let productInfo = products.find(
            (product) => product._id === item._id
          );

          return (
            <div className="border-t border-b py-4 grid grid-cols-[3fr_1fr_1fr] sm:grid-cols-[3fr_1fr_0.5fr] items-center gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={productInfo.image[0]}
                  className="w-16 sm:w-20 shadow-md rounded-md p-1 border border-gray-300"
                  alt=""
                />

                <div className="text-gray-700">
                  <p className="sm:text-sm text-xs font-semibold ">
                    {productInfo.name}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <p className="font-semibold text-lg text-gray-800">
                      ${productInfo.price}
                    </p>
                    <p className="bg-slate-400 text-white px-3 py-1 sm:text-sm rounded-none text-xs">
                      {item.size}
                    </p>
                  </div>
                </div>
              </div>

              <input
                type="number"
                className="sm:max-w-20 max-w-10 border border-gray-300 rounded-md text-center py-2"
                defaultValue={item.quantity}
                onChange={(e) =>
                  e.target.value === 0 || e.target.value === ""
                    ? null
                    : updateCart(item._id, item.size, Number(e.target.value))
                }
              />

              <img
                src={assets.bin_icon}
                className="h-4 cursor-pointer opacity-40 hover:opacity-100"
                alt=""
                onClick={() => updateCart(item._id, item.size, 0)}
              />
            </div>
          );
        })}

        <div className="flex justify-end my-20">
          <div className="w-full sm:w-[450px]">
            <Totalcart />

            <div className="w-full text-end my-10">
              <button
                onClick={() => navigate("/place-order")}
                className="bg-slate-700 hover:bg-slate-500 uppercase text-white px-16 py-3 rounded-md shadow-md transition-all ease-in-out"
              >
                check out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
