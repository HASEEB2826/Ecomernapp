import axios from "axios";
import { toast } from "react-toastify";
import { BackendUrl } from "../App";
import { useEffect } from "react";
import { useState } from "react";
import { assets } from "../assets/admin_assets/assets";

export const Order = ({ token }) => {
  const [orderData, setOrderdata] = useState([]);

  const fetchOrderdata = async () => {
    try {
      const res = await axios.post(
        BackendUrl + "/api/order/all",
        {},
        {
          headers: {
            token: token,
          },
        }
      );

      if (res.data.success) {
        setOrderdata(res.data.orderall);
      } else {
        toast.error("Some error occured");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const orderStatus = async (e, orderId) => {
    try {
      const res = await axios.post(
        BackendUrl + "/api/order/status",
        {
          stauts: e.target.value,
          orderId: orderId,
        },
        {
          headers: {
            token: token,
          },
        }
      );

      if (res.data.success) {
        toast.success("Order status has been updated");
        await fetchOrderdata();
      } else {
        toast.error("Some error occured");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOrderdata();
  }, [token]);

  return (
    <div>
      <p>All Orders</p>

      {orderData.map((order, index) => {
        return (
          <div
            key={index}
            className="grid sm:grid-cols-[1fr_2fr_1fr] items-center md:grid-cols-[1fr_2fr_1fr_1fr_1fr] px-6 sm:px-8 p-3 sm:py-5"
          >
            <img src={assets.parcel_icon} className="w-10" alt="" />

            <div>
              <div>
                {order.items.map((item, idx) => {
                  if (idx === order.items.length - 1) {
                    return (
                      <p>
                        {item.name} {item.size} {item.quantity}
                      </p>
                    );
                  } else {
                    return (
                      <p>
                        {item.name} {item.size} {item.quantity}
                      </p>
                    );
                  }
                })}
              </div>

              {order.address.firstName + " " + order.address.lastName}

              <div>
                <p>{order.address.state}</p>
                <p>
                  {order.address.city +
                    ", " +
                    order.address.country +
                    ", " +
                    order.address.zipcode +
                    ", " +
                    order.address.city +
                    ", " +
                    order.address.street +
                    ", "}
                </p>
              </div>

              <p>{order.address.phone}</p>
            </div>

            <div>
              <p>Items: {order.items.length}</p>
              <p>PaymentMethod: {order.paymentMethod}</p>
              <p>payment: {order.payment ? "Done" : "Pending"}</p>
              <p>Date: {new Date(order.date).toLocaleDateString()}</p>
            </div>

            <p>Amount: ${order.amount}</p>

            <select
              onChange={(e) => orderStatus(e, order._id)}
              name=""
              id=""
              value={order.stauts}
              className="px-3 py-2 rounded-md shadow-md"
            >
              <option value="Order Places">Order Places</option>
              <option value="Packing">Packing</option>
              <option value="Shiped">Shiped</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        );
      })}
    </div>
  );
};
