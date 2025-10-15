import express from "express";
import Userauth from "../Middleware/Userauth.js";
import {
  Allorders,
  Listorder,
  orderStatus,
  Placeorder,
  PlaceorderStripe,
  Verifystripe,
} from "../Controller/orderController.js";
import Adminauth from "../Middleware/Adminauth.js";
const route = express.Router();

//* Admin feature Orders
route.post("/all", Adminauth, Allorders);
route.post("/status", Adminauth, orderStatus);

//* User feature Order Place
route.post("/place", Userauth, Placeorder);
route.post("/stripe", Userauth, PlaceorderStripe);
route.post("/verify", Userauth, Verifystripe);

//* User feature orders List
route.post("/list", Userauth, Listorder);

export default route;
