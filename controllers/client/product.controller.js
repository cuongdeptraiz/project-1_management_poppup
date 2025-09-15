const Product = require("../../models/product.model");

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
