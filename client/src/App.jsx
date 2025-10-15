import React from "react";
import { Route, Routes } from "react-router-dom";
import { Home } from "./Pages/Home";
import { Navbar } from "./Components/Navbar";
import { Footer } from "./Components/Footer";
import { Collection } from "./Pages/Collection";
import { Product } from "./Pages/Product";
import { About } from "./Pages/About";
import { Contact } from "./Pages/Contact";
import { Cart } from "./Pages/Cart";
import { ToastContainer } from "react-toastify";
import { Placeorder } from "./Pages/Placeorder";
import { Order } from "./Pages/Order";
import { Login } from "./Pages/Login";
import { Verify } from "./Pages/Verify";
import { Searchbar } from "./Pages/Searchbar";

export const App = () => {
  return (
    <div className="mx-5 sm:mx-[6vw] md:mx-[7vw] lg:mx-[8vw]">
      <ToastContainer position="top-left" />

      <Navbar />

      <Searchbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/product/:productId" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/place-order" element={<Placeorder />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/orders" element={<Order />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify" element={<Verify />} />
      </Routes>
      <Footer />
    </div>
  );
};
