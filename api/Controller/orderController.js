import Order from "../Models/Ordermodel.js";
import User from "../Models/userModel.js";
import Stripe from "stripe";

// gatewat initiazlize
const stripe = new Stripe(process.env.STRIPE_SEC_KEY);

const currency = "usd";
const deliverycharge = 10;

const Placeorder = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;

    const orderData = {
      userId,
      items,
      amount,
      address,
      paymentMethod: "COD",
      payment: false,
      date: Date.now(),
    };

    const order = new Order(orderData);

    await User.findByIdAndUpdate(userId, { $set: { cartData: {} } });
    await order.save();

    res.json({
      success: true,
      message: "Order has been places successfully",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

const Listorder = async (req, res) => {
  try {
    const { userId } = req.body;
    const orderfind = await Order.find({ userId });

    res.json({
      success: true,
      orderfind,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

const Allorders = async (req, res) => {
  try {
    const orderall = await Order.find({});

    res.json({
      success: true,
      orderall,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

const orderStatus = async (req, res) => {
  try {
    const { orderId, stauts } = req.body;

    const stateorder = await Order.findByIdAndUpdate(orderId, { stauts });

    res.json({
      success: true,
      message: "Order has been updated",
    });
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

const PlaceorderStripe = async (req, res) => {
  try {
    const { userId, items, amount, address } = req.body;
    const { origin } = req.headers;

    const orderData = {
      userId,
      items,
      amount,
      address,
      paymentMethod: "STRIPE",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new Order(orderData);
    await newOrder.save();

    const line_items = items.map((item) => ({
      price_data: {
        currency: currency,
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    line_items.push({
      price_data: {
        currency: currency,
        product_data: {
          name: "Delivery Charges",
        },
        unit_amount: deliverycharge * 100,
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
      line_items,
      mode: "payment",
    });

    res.json({
      success: true,
      session_url: session.url,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

const Verifystripe = async (req, res) => {
  try {
    const { orderId, success, userId } = req.body;

    if (success === "true") {
      await Order.findByIdAndUpdate(orderId, { payment: true });
      await User.findByIdAndUpdate(userId, { cartData: {} });

      res.json({
        success: true,
      });
    } else {
      await Order.findByIdAndDelete(orderId);
      res.json({
        success: false,
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

export {
  Placeorder,
  Listorder,
  Allorders,
  orderStatus,
  PlaceorderStripe,
  Verifystripe,
};
