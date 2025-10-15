import User from "../Models/userModel.js";
import jwt from "jsonwebtoken";
import bcryptjs from "bcryptjs";

const Generatetoken = async (id) => {
  return jwt.sign({ id }, process.env.JWT);
};

const Signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const Existeduser = await User.findOne({ email });
    if (Existeduser) {
      return res.json({
        success: false,
        message: "User is registered already",
      });
    }

    const hashPass = bcryptjs.hashSync(password, 10);

    const newUser = new User({ username, email, password: hashPass });
    const user = await newUser.save();
    const token = await Generatetoken(user._id);

    res.json({
      success: true,
      token,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const Existeduser = await User.findOne({ email });
    if (!Existeduser) {
      return res.json({
        success: false,
        message: "User not founded?",
      });
    }

    const dec_pass = bcryptjs.compareSync(password, Existeduser.password);

    if (dec_pass) {
      const token = await Generatetoken(Existeduser._id);
      res.json({
        success: true,
        token,
      });
    } else {
      res.json({
        success: false,
        message: "!Crediential error",
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

const Admin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign(email + password, process.env.JWT);
      res.json({
        success: true,
        token,
      });
    } else {
      res.json({
        success: false,
        message: "!Crediential error",
      });
    }
  } catch (error) {
    res.json({
      success: false,
      message: error,
    });
  }
};

export { Signup, Login, Admin };
