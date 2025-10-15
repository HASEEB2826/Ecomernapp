import express from "express";
import { Admin, Login, Signup } from "../Controller/userController.js";
const route = express.Router();

route.post("/signup", Signup);
route.post("/login", Login);
route.post("/admin", Admin);

export default route;
