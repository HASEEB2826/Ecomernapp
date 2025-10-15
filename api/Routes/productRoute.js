import express from "express";
import {
  Addproduct,
  Allproducts,
  deleteProduct,
  singleProduct,
} from "../Controller/productController.js";
import upload from "../Config/multer.js";
import Adminauth from "../Middleware/Adminauth.js";

const route = express.Router();

route.post(
  "/add",
  Adminauth,
  upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
    { name: "image3", maxCount: 1 },
    { name: "image4", maxCount: 1 },
  ]),
  Addproduct
);

route.get("/list", Allproducts);

route.get("/single", Adminauth, singleProduct);

route.delete("/delete", Adminauth, deleteProduct);

export default route;
