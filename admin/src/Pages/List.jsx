import axios from "axios";
import React, { useEffect, useState } from "react";
import { BackendUrl } from "../App";
import { toast } from "react-toastify";
import { assets } from "../assets/admin_assets/assets";

export const List = ({ token }) => {
  const [Productsdata, setProductdata] = useState([]);

  const fetchProducts = async () => {
    if (!token) {
      return toast.error("Not Authenticated");
    }

    try {
      const res = await axios.get(
        BackendUrl + "/api/product/list",
        {},
        {
          headers: {
            token: token,
          },
        }
      );

      if (res.data.success) {
        toast.success("Products fetch");
        setProductdata(res.data.products);
      } else {
        toast.error("Some error occued products not fetch");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const deleteProduct = async (productId) => {
    try {
      const res = await axios.delete(BackendUrl + "/api/product/delete", {
        data: {
          productId: productId,
        },
        headers: {
          token: token,
        },
      });

      if (res.data.success) {
        toast.success("Products has been deleted");
        await fetchProducts();
      } else {
        toast.error("Some error occued products not deleted");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [token]);

  return (
    <div>
      <p className="text-lg font-semibold mb-2 uppercase">All Products</p>

      <div className="hidden sm:grid sm:grid-cols-[1fr_2fr_1fr] md:grid-cols-[1fr_2fr_1fr_1fr_1fr] px-3 py-2 bg-slate-300 rounded-md text-slate-700">
        <b>Image</b>
        <b>Name</b>
        <b>Category</b>
        <b>Price</b>
        <b className="text-center">Action</b>
      </div>

      {Productsdata.map((item, index) => (
        <div
          key={index}
          className="grid sm:grid-cols-[1fr_2fr_1fr] md:grid-cols-[1fr_2fr_1fr_1fr_1fr] px-3 py-2"
        >
          <img
            src={item.image[0]}
            className="w-16 sm:w-20 rounded-md shadow-md border border-gray-300 p-1"
            alt=""
          />

          <p>{item.name}</p>
          <p>{item.category}</p>
          <p className="font-semibold">${item.price}</p>

          <img
            onClick={() => deleteProduct(item._id)}
            src={assets.binicon}
            className="h-5 opacity-50 hover:opacity-100 mx-auto cursor-pointer"
            alt=""
          />
        </div>
      ))}
    </div>
  );
};
