import React, { useContext, useEffect, useState } from "react";
import { assets } from "../../public/assets/frontend_assets/assets";
import { Title } from "../Components/Title";
import { shopContext } from "../shopContext/shopContext";
import { Productitem } from "../Components/Productitem";

export const Collection = () => {
  const { products, showSearch, search } = useContext(shopContext);
  const [filterProducts, setfilterProducts] = useState([]);

  const [category, setCategory] = useState([]);
  const [subCategory, setsubCategory] = useState([]);
  const [sortType, setsortType] = useState("relative");

  const Togglecategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setCategory((prev) => [...prev, e.target.value]);
    }
  };

  const TogglesubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setsubCategory((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setsubCategory((prev) => [...prev, e.target.value]);
    }
  };

  // Applyfilter

  const Applyfilter = () => {
    let productsCpy = products.slice();

    if (showSearch && search) {
      productsCpy = productsCpy.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()));
    }

    if (category.length > 0) {
      productsCpy = productsCpy.filter((product) =>
        category.includes(product.category)
      );
    }

    if (subCategory.length > 0) {
      productsCpy = productsCpy.filter((product) =>
        subCategory.includes(product.subCategory)
      );
    }

    setfilterProducts(productsCpy);
  };

  const Sortproducts = () => {
    let productsCpy = [...filterProducts];

    switch (sortType) {
      case "hightolow":
        productsCpy.sort((a, b) => a.price - b.price);
        break;

      case "lowtohigh":
        productsCpy.sort((a, b) => b.price - a.price);
        break;

      default:
        Applyfilter();
        break;
    }

    setfilterProducts(productsCpy);
  };

  useEffect(() => {
    Sortproducts();
  }, [sortType]);

  useEffect(() => {
    Applyfilter();
  }, [category, subCategory, search, showSearch]);

  useEffect(() => {
    setfilterProducts(products);
  }, [products]);

  return (
    <div className="border-t-2 pt-10 flex flex-col sm:flex-row gap-7 ">
      {/* Left section */}
      <div className="min-w-60">
        <p className="text-lg font-semibold uppercase flex items-center gap-2">
          filter's
          <img src={assets.dropdown_icon} className={`rotate-90 h-4`} alt="" />
        </p>

        {/* Category section */}

        <div className="border border-gray-400 px-5 py-2 mt-5 shadow-md rounded-md">
          <p className="uppercase font-semibold text-sm mb-2">category</p>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2">
              <input onClick={Togglecategory} type="checkbox" value={"Men"} />
              Men
            </label>
            <label className="flex items-center gap-2">
              <input onClick={Togglecategory} type="checkbox" value={"Women"} />
              Women
            </label>
            <label className="flex items-center gap-2">
              <input onClick={Togglecategory} type="checkbox" value={"Kids"} />
              Kids
            </label>
          </div>
        </div>

        {/* subCategory section */}

        <div className="border border-gray-400 px-5 py-2 mt-5 shadow-md rounded-md">
          <p className="uppercase font-semibold text-sm mb-2">type</p>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2">
              <input
                onClick={TogglesubCategory}
                type="checkbox"
                value={"Topwear"}
              />
              Topwear
            </label>
            <label className="flex items-center gap-2">
              <input
                onClick={TogglesubCategory}
                type="checkbox"
                value={"Bottomwear"}
              />
              Bottomwear
            </label>
            <label className="flex items-center gap-2">
              <input
                onClick={TogglesubCategory}
                type="checkbox"
                value={"Winterwear"}
              />
              Winterwear
            </label>
          </div>
        </div>
      </div>

      {/* Right section */}

      <div className="flex-1">
        <div className="text-sm lg:text-xl flex justify-between items-center gap-5 mb-10">
          <Title text1={"ALL"} text2={"COLLECTION"} />

          <select
            onChange={(e) => setsortType(e.target.value)}
            className="px-3 xl:px-10 py-2 rounded-md text-sm"
          >
            <option value="relative">Sortby: Relative</option>
            <option value="hightolow">Sortby: High to Low</option>
            <option value="lowtohigh">Sortby: Low to High</option>
          </select>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 gap-y-10">
          {filterProducts.map((item, index) => (
            <Productitem
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
              key={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
