import jwt from "jsonwebtoken";

const Userauth = (req, res, next) => {
  try {
    const { token } = req.headers;

    if (!token) {
      return res.json({
        success: false,
        message: "Not authenticated",
      });
    }

    const dec_token = jwt.verify(token, process.env.JWT);

    req.body.userId = dec_token.id;

    next();
  } catch (error) {
    res.json({
      success: false,
      message: "Not authenticated",
    });
  }
};

export default Userauth;
