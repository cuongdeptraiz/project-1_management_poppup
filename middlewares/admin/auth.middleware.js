const config = require("../../config/system");
const Account = require("../../models/account.model");
const Role = require("../../models/roles.model");
const Product = require("../../models/product.model");
const Category = require("../../models/category.model");
const Order = require("../../models/order.model");
//
module.exports.requireAuth = async (req, res, next) => {
  if (!req.cookies.token) {
    res.redirect(`${config.prefixAdmin}/auth/login`);
  } else {
    const user = await Account.findOne({
      token: req.cookies.token,
    }).select("-password");
    if (!user) {
      res.redirect(`${config.prefixAdmin}/auth/login`);
    } else {
      const role = await Role.findOne({
        _id: user.role_id,
      }).select("tieu_de quyen");
      //product
      const countAllProduct = await Product.countDocuments({});
      const countActiveProduct = await Product.countDocuments({
        trang_thai: "active",
      });
      const countInactiveProduct = await Product.countDocuments({
        trang_thai: "inactive",
      });
      //danh mục
      const countAllCategory = await Category.countDocuments({});
      const countActiveCategory = await Category.countDocuments({
        trang_thai: "active",
      });
      const countInactiveCategory = await Category.countDocuments({
        trang_thai: "inactive",
      });
      //đơn hàng
      const countAllOrder = await Order.countDocuments({});
      const countActiveOrder = await Order.countDocuments({
        status: "wait",
      });
      const countInactiveOrder = await Order.countDocuments({
        status: "approved",
      });
      //Tài khoản
      const countAllAccount = await Account.countDocuments({});
      const countActiveAccount = await Account.countDocuments({
        trang_thai: "active",
      });
      const countInactiveAccount = await Account.countDocuments({
        trang_thai: "inactive",
      });
      //
      //sản phẩm
      res.locals.countAllProduct = countAllProduct;
      res.locals.countActiveProduct = countActiveProduct;
      res.locals.countInactiveProduct = countInactiveProduct;
      //danh mục
      res.locals.countAllCategory = countAllCategory;
      res.locals.countActiveCategory = countActiveCategory;
      res.locals.countInactiveCategory = countInactiveCategory;
      //đơn hàng
      res.locals.countAllOrder = countAllOrder;
      res.locals.countActiveOrder = countActiveOrder;
      res.locals.countInactiveOrder = countInactiveOrder;
      //tài khoản
      res.locals.countAllAccount = countAllAccount;
      res.locals.countActiveAccount = countActiveAccount;
      res.locals.countInactiveAccount = countInactiveAccount;
      //
      res.locals.user = user;
      res.locals.role = role;
      next();
    }
  }
};
