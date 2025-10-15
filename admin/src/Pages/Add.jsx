import React, { useState } from "react";
import axios from "axios";
import { assets } from "../assets/admin_assets/assets";
import { BackendUrl } from "../App";
import { toast } from "react-toastify";

export const Add = ({ token }) => {
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setdescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);

  const formHandel = async (e) => {
    e.preventDefault();

    try {
      const formdata = new FormData();

      image1 && formdata.append("image1", image1);
      image2 && formdata.append("image2", image2);
      image3 && formdata.append("image3", image3);
      image4 && formdata.append("image4", image4);

      formdata.append("name", name);
      formdata.append("description", description);
      formdata.append("price", price);
      formdata.append("category", category);
      formdata.append("subCategory", subCategory);
      formdata.append("sizes", JSON.stringify(sizes));
      formdata.append("bestseller", bestseller);

      const res = await axios.post(BackendUrl + "/api/product/add", formdata, {
        headers: {
          token: token,
        },
      });

      if (res.data.success) {
        toast.success("Product has been added");
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);

        setName("");
        setdescription("");
        setPrice("");
        setSizes([]);
        setBestseller(false);
      } else {
        toast.error("Some error occured due to product has not added");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={formHandel} className="flex flex-col gap-5">
      <p className="font-semibold">Upload Images:</p>

      <div className="flex gap-6 items-center">
        <label htmlFor="image1">
          <img
            src={!image1 ? assets.upload_area : URL.createObjectURL(image1)}
            className="w-16 cursor-pointer"
            alt=""
          />
          <input
            onChange={(e) => setImage1(e.target.files[0])}
            type="file"
            hidden
            id="image1"
            accept="image/*"
          />
        </label>
        <label htmlFor="image2">
          <img
            src={!image2 ? assets.upload_area : URL.createObjectURL(image2)}
            className="w-16 cursor-pointer"
            alt=""
          />
          <input
            onChange={(e) => setImage2(e.target.files[0])}
            type="file"
            hidden
            id="image2"
            accept="image/*"
          />
        </label>
        <label htmlFor="image3">
          <img
            src={!image3 ? assets.upload_area : URL.createObjectURL(image3)}
            className="w-16 cursor-pointer"
            alt=""
          />
          <input
            onChange={(e) => setImage3(e.target.files[0])}
            type="file"
            hidden
            id="image3"
            accept="image/*"
          />
        </label>
        <label htmlFor="image4">
          <img
            src={!image4 ? assets.upload_area : URL.createObjectURL(image4)}
            className="w-16 cursor-pointer"
            alt=""
          />
          <input
            onChange={(e) => setImage4(e.target.files[0])}
            type="file"
            hidden
            id="image4"
            accept="image/*"
          />
        </label>
      </div>

      <div>
        <p className="font-semibold mb-2">Enter product name</p>
        <input
          type="text"
          className="w-full border border-gray-300 px-5 py-2 max-w-[450px] rounded-md outline-none"
          placeholder="Product name...."
          onChange={(e) => setName(e.target.value)}
          value={name}
        />
      </div>

      <div>
        <p className="font-semibold mb-2">Enter desctiption name</p>
        <textarea
          type="text"
          className="w-full border border-gray-300 px-5 py-2 max-w-[450px] rounded-md outline-none"
          placeholder="Description name...."
          onChange={(e) => setdescription(e.target.value)}
          value={description}
        />
      </div>

      <div className="flex gap-5 w-full flex-col sm:flex-row">
        <div>
          <p className=" mb-2">
            Select <span className="font-semibold">Category</span>
          </p>
          <select
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 rounded-md cursor-pointer"
          >
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>
        <div>
          <p className=" mb-2">
            Select <span className="font-semibold">SubCategory</span>
          </p>
          <select
            onChange={(e) => setSubCategory(e.target.value)}
            className="px-3 py-2 rounded-md cursor-pointer"
          >
            <option value="Topwear">Topwear</option>
            <option value="Bottomwear">Bottomwear</option>
            <option value="Winterwear">Winterwear</option>
          </select>
        </div>
        <div>
          <p className=" mb-2">
            Select <span className="font-semibold">Price</span>
          </p>
          <input
            onChange={(e) => setPrice(e.target.value)}
            value={price}
            type="number"
            placeholder="$"
            className="border border-gray-300 px-3 py-2 rounded-md w-full max-w-[100px]"
          />
        </div>
      </div>

      <div className="flex flex-col items-start sm:flex-row gap-5">
        <div
          onClick={() =>
            setSizes((prev) =>
              prev.includes("S")
                ? prev.filter((item) => item !== "S")
                : [...prev, "S"]
            )
          }
        >
          <p
            className={`${
              sizes.includes("S") ? "bg-slate-600" : "bg-slate-400"
            } px-5 py-2 rounded-md text-white cursor-pointer`}
          >
            S
          </p>
        </div>
        <div
          onClick={() =>
            setSizes((prev) =>
              prev.includes("M")
                ? prev.filter((item) => item !== "M")
                : [...prev, "M"]
            )
          }
        >
          <p
            className={`${
              sizes.includes("M") ? "bg-slate-600" : "bg-slate-400"
            } px-5 py-2 rounded-md text-white cursor-pointer`}
          >
            M
          </p>
        </div>
        <div
          onClick={() =>
            setSizes((prev) =>
              prev.includes("L")
                ? prev.filter((item) => item !== "L")
                : [...prev, "L"]
            )
          }
        >
          <p
            className={`${
              sizes.includes("L") ? "bg-slate-600" : "bg-slate-400"
            } px-5 py-2 rounded-md text-white cursor-pointer`}
          >
            L
          </p>
        </div>
        <div
          onClick={() =>
            setSizes((prev) =>
              prev.includes("XL")
                ? prev.filter((item) => item !== "XL")
                : [...prev, "XL"]
            )
          }
        >
          <p
            className={`${
              sizes.includes("XL") ? "bg-slate-600" : "bg-slate-400"
            } px-5 py-2 rounded-md text-white cursor-pointer`}
          >
            XL
          </p>
        </div>
        <div
          onClick={() =>
            setSizes((prev) =>
              prev.includes("XXL")
                ? prev.filter((item) => item !== "XXL")
                : [...prev, "XXL"]
            )
          }
        >
          <p
            className={`${
              sizes.includes("XXL") ? "bg-slate-600" : "bg-slate-400"
            } px-5 py-2 rounded-md text-white cursor-pointer`}
          >
            XXL
          </p>
        </div>
      </div>

      <div className="flex gap-4 items-center">
        <input
          onClick={(e) => setBestseller(!bestseller)}
          type="checkbox"
          id="bestseller"
          className=""
        />
        <label htmlFor="bestseller" className="cursor-pointer">
          Add Product to Bestseller
        </label>
      </div>

      <button className="w-[200px] bg-slate-600 text-white py-2 rounded-md shadow-md hover:bg-slate-500 transition-all ease-in-out">
        Add Product
      </button>
    </form>
  );
};
