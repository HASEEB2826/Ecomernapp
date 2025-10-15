import React, { useContext, useEffect, useState } from "react";
import { Title } from "../Components/Title";
import { shopContext } from "../shopContext/shopContext";
import axios from "axios";

export const Order = () => {
  const { products, BackendUrl, token } = useContext(shopContext);
  const [orderData, setorderData] = useState([]);

  const fetchOrderdata = async () => {
    try {
      const res = await axios.post(BackendUrl + "/api/order/list", orderData, {
        headers: {
          token: token,
        },
      });

      if (res.data.success) {
        let orderitems = [];

        res.data.orderfind.map((order) => {
          order.items.map((item) => {
            item["stauts"] = order.stauts;
            item["paymentMethod"] = order.paymentMethod;
            item["payment"] = order.payment;
            item["date"] = order.date;
            orderitems.push(item);
          });
        });

        setorderData(orderitems);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOrderdata();
  }, [token]);

  return (
    <div className="border-t-2 pt-10">
      <div className="text-xl">
        <Title text1={"MY"} text2={"ORDERS"} />
      </div>

      {orderData.map((item, index) => (
        <div
          key={index}
          className="border-t border-b py-4 flex flex-col sm:flex-row justify-between gap-5"
        >
          <div className="flex items-center gap-3">
            <img
              src={item.image[0]}
              className="w-16 sm:w-20 shadow-md rounded-md p-1"
              alt=""
            />

            <div>
              <p className="text-sm font-semibold">{item.name}</p>

              <div className="flex text-sm font-semibold items-center gap-4 text-gray-700 py-1">
                <p>${item.price}</p>
                <p>Quantity: {item.quantity}</p>
                <p>Size: {item.size}</p>
              </div>

              <p className="font-semibold text-sm">
                Date:{" "}
                <span className="font-normal text-gray-500">
                  {new Date(item.date).toLocaleDateString()}
                </span>
              </p>

              <p className="font-semibold text-sm">
                Paymentmethod:{" "}
                <span className="font-normal text-gray-500">
                  {item.paymentMethod}
                </span>
              </p>
            </div>
          </div>

          <div className="flex justify-between w-full sm:w-2/4 items-center">
            <div className="flex items-center gap-3">
              <p className="min-w-3 h-3 bg-green-400 border rounded-full border-gray-300"></p>
              <p>{item.stauts}</p>
            </div>

            <button
              onClick={() => fetchOrderdata()}
              className="border border-gray-300 px-10 py-2 transition-all hover:bg-slate-100 text-gray-700"
            >
              Track Order
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
