import React, { useContext } from "react";
import { Title } from "./Title";
import { shopContext } from "../shopContext/shopContext";

export const Totalcart = () => {
  const { Gettotalcart, delivery_fee } = useContext(shopContext);

  return (
    <div className="">
      <div className="text-lg mb-6">
        <Title text1={"TOTAL"} text2={"CART"} />
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <p>Subtotal</p>
          <p>{Gettotalcart()}.00</p>
        </div>
        <hr />
        <div className="flex justify-between items-center">
          <p>Delivery Fee</p>
          <p>{delivery_fee}.00</p>
        </div>
        <hr />
        <div className="flex justify-between items-center">
          <b>Total</b>
          <b>{Gettotalcart() === 0 ? 0 : Gettotalcart() + delivery_fee}.00</b>
        </div>
        <hr />
      </div>
    </div>
  );
};
