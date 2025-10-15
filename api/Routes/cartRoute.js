import express from "express";
import Userauth from "../Middleware/Userauth.js";
import { Addproduct, Listproducts, updateProduct } from "../Controller/cartController.js";
const route = express.Router();

route.post("/add", Userauth, Addproduct);

route.post("/list", Userauth, Listproducts);

route.post("/update", Userauth, updateProduct);

export default route;
