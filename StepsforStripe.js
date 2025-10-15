route.post("/stripe", Userauth, stripePayment);
route.post("/verify", Userauth, Verifystripe);


const stripePayment = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;
    const { origin } = req.headers;

    const orderData = {
      userId,
      items,
      amount,
      address,
      paymentMethod: "STRIPE",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new Order(orderData);
    await newOrder.save();

    const line_items = items.map((item) => ({
      price_data: {
        currency: currency,
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    line_items.push({
      price_data: {
        currency: currency,
        product_data: {
          name: "Delivery Charges",
        },
        unit_amount: deliverycharge * 100,
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
      line_items,
      mode: "payment",
    });

    res.json({
      success: true,
      session_url: session.url,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

// Verify stripe

const Verifystripe = async (req, res) => {
  try {
    const { orderId, success, userId } = req.body;

    if (success === 'true') {
      await Order.findByIdAndUpdate(orderId, { payment: true });
      await User.findByIdAndUpdate(userId, { cartData: {} });

      res.json({
        success: true,
      });
    } else {
      await Order.findByIdAndDelete(orderId);
      res.json({
        success: false,
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};


 case "stripe":
          const resStripe = await axios.post(
            BackendUrl + "/api/order/stripe",
            orderData,
            {
              headers: {
                token: token,
              },
            }
          );

          if (resStripe.data.success) {
            const { session_url } = resStripe.data;
            window.location.replace(session_url);
          } else {
            toast.error(resStripe.data.message);
          }

          break;

        default:
          break;


          import React from "react";
import { useContext } from "react";
import { shopContext } from "../shopContext/shopContext";
import { useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";

export const Verify = () => {
  const { token, navigate, setcartItem, BackendUrl } = useContext(shopContext);
  const [searchParams, setsearchParams] = useSearchParams();

  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");

  const verifyPayment = async () => {
    try {
      if (!token) {
        return null;
      }

      const res = await axios.post(
        BackendUrl + "/api/order/verify",
        {
          success,
          orderId,
        },
        {
          headers: {
            token: token,
          },
        }
      );

      if (res.data.success) {
        setcartItem({});
        navigate("/orders");
      } else {
        navigate("/cart");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    verifyPayment();
  }, [token]);

  return <div></div>;
};

import React, { useContext, useEffect, useState } from "react";
import { shopContext } from "../shopContext/shopContext";
import { assets } from "../../public/assets/frontend_assets/assets";
import { useLocation } from "react-router-dom";

export const Searchbar = () => {
  const { search, setSearch, showSearch, setshowSearch } =
    useContext(shopContext);

  const [visible, setVisible] = useState(false);

  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes("collection")) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [location]);

  return showSearch && visible ? (
    <div className="border-t border-b bg-gray-50 py-4 text-center">
      <div className="inline-flex items-center justify-center border border-gray-400 px-5 py-2 my5 mx-3 rounded-full w-3/4 sm:w-1/2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="text"
          placeholder="Search"
          className="flex-1 outline-none bg-inherit text-sm"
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

if (showSearch && search) {
      productsCpy = productsCpy.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }