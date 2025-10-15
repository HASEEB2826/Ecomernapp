import React, { useContext, useState } from "react";
import { Title } from "../Components/Title";
import { Totalcart } from "../Components/Totalcart";
import { assets } from "../../public/assets/frontend_assets/assets";
import { shopContext } from "../shopContext/shopContext";
import axios from "axios";
import { toast } from "react-toastify";

export const Placeorder = () => {
  const {
    cartItem,
    setcartItem,
    Gettotalcart,
    navigate,
    BackendUrl,
    token,
    products,
    setToken,
    delivery_fee,
  } = useContext(shopContext);
  const [paymentMethod, setpaymentMethod] = useState("cod");

  const [fromdata, setFormdata] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  console.log(fromdata);

  const handelonchangeform = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormdata((data) => ({ ...data, [name]: value }));
  };

  const handelFormsubmit = async (e) => {
    e.preventDefault();

    try {
      let orderItem = [];

      for (let itemId in cartItem) {
        for (let size in cartItem[itemId]) {
          if (cartItem[itemId][size] > 0) {
            let itemInfo = structuredClone(
              products.find((product) => product._id === itemId)
            );

            if (itemInfo) {
              itemInfo.size = size;
              itemInfo.quantity = cartItem[itemId][size];
              orderItem.push(itemInfo);
            }
          }
        }
      }

      let orderData = {
        items: orderItem,
        address: fromdata,
        amount: Gettotalcart() + delivery_fee,
      };

      switch (paymentMethod) {
        case "cod":
          const res = await axios.post(
            BackendUrl + "/api/order/place",
            orderData,
            {
              headers: {
                token: token,
              },
            }
          );

          if (res.data.success) {
            toast.success("Order has been Places");
            setcartItem({});
            navigate("/");
          } else {
            toast.error(res.data.message);
          }

          break;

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
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form
      onSubmit={handelFormsubmit}
      className="flex flex-col sm:flex-row border-t-2 pt-14 gap-10 justify-between"
    >
      {/* Left section */}

      <div className="w-full sm:w-[470px] flex flex-col gap-2">
        <Title text1={"ORDER"} text2={"INFORMATION"} />

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Firstname"
            className="w-full border px-3 py-2 rounded-md outline-none"
            onChange={handelonchangeform}
            value={fromdata.firstName}
            name="firstName"
          />
          <input
            type="text"
            placeholder="Lastname"
            className="w-full border px-3 py-2 rounded-md outline-none"
            onChange={handelonchangeform}
            value={fromdata.lastName}
            name="lastName"
          />
        </div>

        <input
          type="text"
          placeholder="Email address"
          className="w-full border px-3 py-2 rounded-md outline-none"
          onChange={handelonchangeform}
          value={fromdata.email}
          name="email"
        />

        <input
          type="text"
          placeholder="Street"
          className="w-full border px-3 py-2 rounded-md outline-none"
          onChange={handelonchangeform}
          value={fromdata.street}
          name="street"
        />

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="City"
            className="w-full border px-3 py-2 rounded-md outline-none"
            onChange={handelonchangeform}
            value={fromdata.city}
            name="city"
          />
          <input
            type="text"
            placeholder="State"
            className="w-full border px-3 py-2 rounded-md outline-none"
            onChange={handelonchangeform}
            value={fromdata.state}
            name="state"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Zipcode"
            className="w-full border px-3 py-2 rounded-md outline-none"
            onChange={handelonchangeform}
            value={fromdata.zipcode}
            name="zipcode"
          />
          <input
            type="text"
            placeholder="Country"
            className="w-full border px-3 py-2 rounded-md outline-none"
            onChange={handelonchangeform}
            value={fromdata.country}
            name="country"
          />
        </div>

        <input
          type="text"
          placeholder="Phone"
          className="w-full border px-3 py-2 rounded-md outline-none"
          onChange={handelonchangeform}
          value={fromdata.phone}
          name="phone"
        />
      </div>

      {/* Right section */}

      <div className="mt-10">
        <div className="w-full sm:w-[350px] xl:w-[450px] mb-5">
          <Totalcart />
        </div>

        <div>
          <Title text1={"PAYMENT"} text2={"METHOD"} />

          <div className="flex flex-col md:flex-row gap-3">
            <div
              onClick={() => setpaymentMethod("stripe")}
              className="flex items-center border border-gray-300 px-5 py-2 rounded-md shadow-md cursor-pointer"
            >
              <p
                className={` ${
                  paymentMethod === "stripe" ? "bg-green-500/70" : ""
                } min-w-3 h-3  border border-gray-300 rounded-full`}
              ></p>
              <img src={assets.stripe_logo} className="h-4 mx-2" alt="" />
            </div>
            <div
              onClick={() => setpaymentMethod("razorpay")}
              className="flex items-center border border-gray-300 px-5 py-2 rounded-md shadow-md cursor-pointer"
            >
              <p
                className={` ${
                  paymentMethod === "razorpay" ? "bg-green-500/70" : ""
                } min-w-3 h-3  border border-gray-300 rounded-full `}
              ></p>
              <img src={assets.razorpay_logo} className="h-4 mx-2" alt="" />
            </div>
            <div
              onClick={() => setpaymentMethod("cod")}
              className="flex items-center border border-gray-300 px-5 py-2 rounded-md shadow-md cursor-pointer"
            >
              <p
                className={` ${
                  paymentMethod === "cod" ? "bg-green-500/70" : ""
                } min-w-3 h-3  border border-gray-300 rounded-full cursor-pointer`}
              ></p>
              <p className="mx-2 text-sm font-semibold text-gray-600">COD</p>
            </div>
          </div>
        </div>

        <div className="w-full text-end my-10">
          <button className="bg-slate-700 hover:bg-slate-500 uppercase text-white px-16 py-3 rounded-md shadow-md transition-all ease-in-out">
            place orders
          </button>
        </div>
      </div>
    </form>
  );
};
