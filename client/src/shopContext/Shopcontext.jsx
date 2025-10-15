import React, { createContext, useEffect, useState } from "react";
import { products } from "../../public/assets/frontend_assets/assets";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const BackendUrl = import.meta.env.VITE_BACKEND_URL;

export const shopContext = createContext();

export const ShopcontextProvider = ({ children }) => {
  const currency = "$";
  const delivery_fee = 20;

  const [search, setSearch] = useState("");
  const [showSearch, setshowSearch] = useState(false);

  const [products, setProducts] = useState([]);

  const [token, setToken] = useState("");

  const [cartItem, setcartItem] = useState({});
  const navigate = useNavigate();

  // Fetch products

  const Fetchproducts = async () => {
    try {
      const res = await axios.get(BackendUrl + "/api/product/list", {});

      if (res.data.success) {
        setProducts(res.data.products);
      } else {
        toast.error("Some error occued products not fetch");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    Fetchproducts();
  }, []);

  //* Add to cart

  const Addtocart = async (itemId, size) => {
    const Cartdata = structuredClone(cartItem);

    if (!size) {
      return toast.error("Please select the size first ");
    }

    if (Cartdata[itemId]) {
      if (Cartdata[itemId][size]) {
        Cartdata[itemId][size] += 1;
      } else {
        Cartdata[itemId][size] = 1;
      }
    } else {
      Cartdata[itemId] = {};
      Cartdata[itemId][size] = 1;
    }

    if (token) {
      try {
        const res = await axios.post(
          BackendUrl + "/api/cart/add",
          {
            itemId,
            size,
          },
          {
            headers: {
              token: token,
            },
          }
        );

        console.log(res);

        if (res.data.success) {
          toast.success(res.data.message);
        } else {
          toast.error("Some error occured product is not added");
        }
      } catch (error) {
        console.log(error);
      }
    }

    setcartItem(Cartdata);
  };

  //* Cartcount
  const Cartcount = () => {
    let count = 0;

    for (let itemId in cartItem) {
      for (let size in cartItem[itemId]) {
        try {
          if (cartItem[itemId][size] > 0) {
            count += cartItem[itemId][size];
          }
        } catch (error) {}
      }
    }

    return count;
  };

  //* updateCart
  const updateCart = async (itemId, size, quantity) => {
    let cartData = structuredClone(cartItem);

    cartData[itemId][size] = quantity;

    if (token) {
      try {
        const res = await axios.post(
          BackendUrl + "/api/cart/update",
          {
            itemId,
            size,
            quantity,
          },
          {
            headers: {
              token: token,
            },
          }
        );

        console.log(res);

        if (res.data.success) {
          toast.success(res.data.message);
        } else {
          toast.error("Some error occured product is not added");
        }
      } catch (error) {
        console.log(error);
      }
    }

    setcartItem(cartData);
  };

  //* Gettotalcart
  const Gettotalcart = () => {
    let cartAmount = 0;

    for (let itemId in cartItem) {
      let productInfo = products.find((product) => product._id === itemId);
      try {
        for (let size in cartItem[itemId]) {
          if (cartItem[itemId][size] > 0) {
            cartAmount += productInfo.price * cartItem[itemId][size];
          }
        }
      } catch (error) {}
    }

    return cartAmount;
  };

  const fetchProducts = async (token) => {
    try {
      const res = await axios.post(
        BackendUrl + "/api/cart/list",
        {},
        {
          headers: {
            token: token,
          },
        }
      );

      if (res.data.success) {
        setcartItem(res.data.cartData);
      } else {
        toast.error("Some error occued products not fetch");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!token && localStorage.getItem("token")) {
      setToken(localStorage.getItem("token"));
      fetchProducts(localStorage.getItem("token"));
    }
  }, []);

  useEffect(() => {
    console.log(cartItem);
  }, [cartItem]);

  const value = {
    products,
    currency,
    delivery_fee,
    cartItem,
    setcartItem,
    Addtocart,
    Cartcount,
    updateCart,
    Gettotalcart,
    navigate,
    BackendUrl,
    token,
    setToken,
    search,
    setSearch,
    showSearch,
    setshowSearch,
  };

  return <shopContext.Provider value={value}>{children}</shopContext.Provider>;
};
