const Cart = require("../../models/cart.model");
const Product = require("../../models/product.model");
const Order = require("../../models/order.model");
const helper = require("../../helpers/priceNew");
// [POST] /checkout
module.exports.checkout = async (req, res) => {
  const carts = await Cart.findOne({
    _id: req.cookies.cartId,
  });
  if (carts.products.length > 0) {
    for (const item of carts.products) {
      const productId = item.product_id;
      const products = await Product.findOne({
        _id: productId,
      }).select("ten_san_pham gia giam_gia hinh_anh slug");
      products.priceNew = helper.priceNew(products);
      item.productInfo = products;
    }
  }
  if (carts) {
    carts.totalPrice = Number(
      carts.products.reduce(
        (sum, item) => sum + item.quantity * item.productInfo.priceNew,
        0
      )
    ).toLocaleString("vi-VN");
  }
  if (carts) {
    carts.totalQuantity = Number(
      carts.products.reduce(
        (sum, item) => sum + item.quantity * item.productInfo.priceNew,
        0
      )
    ).toLocaleString("vi-VN");
  }
  res.render("client/pages/checkout/checkout.pug", {
    pageTitle: "Đặt hàng",
    cart: carts,
  });
};
// [POST] /checkout/order
module.exports.order = async (req, res) => {
  const cartId = req.cookies.cartId;
  const userInfo = req.body;
  const cart = await Cart.findOne({
    _id: cartId,
  });
  const products = [];
  for (const item of cart.products) {
    const objProduct = {
      product_id: item.product_id,
      price: 0,
      giam_gia: 0,
      quantity: item.quantity,
    };
    const productInfo = await Product.findOne({
      _id: item.product_id,
    }).select("gia giam_gia so_luong");
    objProduct.price = productInfo.gia;
    objProduct.giam_gia = productInfo.giam_gia;
    products.push(objProduct);
  }
  const orderInfo = {
    cart_id: cartId,
    userInfo: userInfo,
    products: products,
  };
  const order = new Order(orderInfo);
  await order.save();
  await Cart.updateOne(
    {
      _id: cartId,
    },
    {
      products: [],
    }
  );
  for (const item of cart.products) {
    const productInfo = await Product.findOne({
      _id: item.product_id,
    }).select("so_luong");
    const quantityNew = productInfo.so_luong - item.quantity;
    await Product.updateOne(
      {
        _id: item.product_id,
      },
      {
        so_luong: quantityNew,
      }
    );
  }
  req.flash("success", "Đặt hàng thành công");
  res.redirect("/");
};
