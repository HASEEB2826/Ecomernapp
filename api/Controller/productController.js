import { v2 as cloudinary } from "cloudinary";
import Product from "../Models/productModel.js";

const Addproduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      bestseller,
      sizes,
    } = req.body;

    console.log(
      name,
      description,
      price,
      category,
      subCategory,
      bestseller,
      sizes
    );

    const image1 = req.files.image1 && req.files.image1[0];
    const image2 = req.files.image2 && req.files.image2[0];
    const image3 = req.files.image3 && req.files.image3[0];
    const image4 = req.files.image4 && req.files.image4[0];

    const images = [image1, image2, image3, image4].filter(
      (item) => item !== undefined
    );

    let uploadImage = await Promise.all(
      images.map(async (item) => {
        let upload = await cloudinary.uploader.upload(item.path, {
          resource_type: "image",
        });
        return upload.secure_url;
      })
    );

    const Productdata = {
      name,
      description,
      price: Number(price),
      category,
      subCategory,
      sizes: JSON.parse(sizes),
      bestseller: bestseller === "true" ? true : false,
      image: uploadImage,
      date: Date.now(),
    };

    const product = new Product(Productdata);
    await product.save();

    res.json({
      success: true,
      message: "Product is added succesfully",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

const Allproducts = async (req, res) => {
  try {
    const products = await Product.find({});

    res.json({
      success: true,
      products,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body;

    const product = await Product.findById(productId);

    if (!product) {
      return res.json({
        success: false,
        message: "Product not founded",
      });
    }

    res.json({
      success: true,
      product,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { productId } = req.body;

    const product = await Product.findByIdAndDelete(productId);

    if (!product) {
      return res.json({
        success: false,
        message: "Product not founded",
      });
    }

    res.json({
      success: true,
      message: "Product has been deleted",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

export { Addproduct, Allproducts, singleProduct, deleteProduct };
