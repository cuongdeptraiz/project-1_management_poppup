const Product = require("../../models/product.model");
const User = require("../../models/user.model");

// [GET] /
//
module.exports.home = async (req, res) => {
  const products = await Product.find({
    delete: "false",
    trang_thai: "active",
  }).sort({ createdAt: -1 });
  let newProduct = products.map((item) => {
    item.priceNew = (item.gia - item.gia * (item.giam_gia / 100)).toFixed(0);
    item.priceNew = Number(item.priceNew).toLocaleString("vi-VN");

    return item;
  });

  res.render("client/pages/home/home.pug", {
    pageTitle: "Trang chủ",
    products: newProduct,
  });
};
// [GET] /:slug
//
module.exports.infoProduct = async (req, res) => {
  const product = await Product.find({
    slug: req.params.slug,
  });
  let newProduct = product.map((item) => {
    item.priceNew = (item.gia - item.gia * (item.giam_gia / 100)).toFixed(0);
    item.priceNew = Number(item.priceNew).toLocaleString("vi-VN");

    return item;
  });
  res.render("client/pages/product/product.pug", {
    pageTitle: "Trang sản phẩm",
    products: newProduct,
  });
};
//
