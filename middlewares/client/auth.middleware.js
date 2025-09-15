const config = require("../../config/system");
const User = require("../../models/user.model");
const Cart = require("../../models/cart.model");
const Order = require("../../models/order.model");
const Product = require("../../models/product.model");
//
module.exports.requireAuthUser = async (req, res, next) => {
  if (req.cookies.tokenUser) {
    const user = await User.findOne({
      tokenUser: req.cookies.tokenUser,
      delete: "false",
    }).select("-password");

    res.locals.users = user;
    next();
  } else {
    next();
  }
};
//
module.exports.requireAuthUserInfo = async (req, res, next) => {
  if (!req.cookies.tokenUser) {
    res.redirect("/auth/login");
  } else {
    next();
  }
};
