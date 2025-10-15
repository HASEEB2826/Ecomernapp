import React, { useContext, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { shopContext } from "../shopContext/shopContext";
import axios from "axios";

export const Verify = () => {
  const { token, navigate, setcartItem, BackendUrl } = useContext(shopContext);
  const [searchParams, setsearchParams] = useSearchParams();

  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");

  const verifyPayment = async () => {
    if (!token) {
      return null;
    }

    try {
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

      console.log(res);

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

  return <div>Verify</div>;
};
