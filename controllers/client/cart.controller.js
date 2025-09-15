const Product = require("../../models/product.model");
const Cart = require("../../models/cart.model");
const helper = require("../../helpers/priceNew");
//
module.exports.cart = async (req, res) => {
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
  // const products = await Product.find({});
  res.render("client/pages/cart/cart.pug", {
    pageTitle: "Trang giỏ hàng",
    cart: carts,
  });
};

module.exports.addProductCart = async (req, res) => {
  const id = req.params.productId;
  const quantity = parseInt(req.body.quantity);
  const cartId = req.cookies.cartId;
  const cart = await Cart.findOne({
    _id: cartId,
  });
  if (cart) {
    var checkCart = cart.products.find((item) => item.product_id == id);
  }
  if (checkCart) {
    const quantityNew = quantity + checkCart.quantity;
    await Cart.updateOne(
      {
        _id: cartId,
        "products.product_id": id,
      },
      {
        $set: {
          "products.$.quantity": quantityNew,
        },
      }
    );
  } else {
    const objCart = {
      product_id: id,
      quantity: quantity,
    };
    await Cart.updateOne(
      { _id: cartId },
      {
        $push: { products: objCart },
      }
    );
  }

  req.flash("success", "Đã thêm sản phẩm vào giỏ");
  res.redirect(req.get("Referrer") || "/cart");
};
module.exports.deleteProductCart = async (req, res) => {
  const cartId = req.cookies.cartId;
  const productId = req.body.id;
  try {
    await Cart.updateOne(
      {
        _id: cartId,
      },
      {
        $pull: {
          products: {
            product_id: productId,
          },
        },
      }
    );
    req.flash("success", "Xóa sản phẩm thành công");
    res.json({ success: true });
  } catch (error) {
    req.flash("error", "Có lỗi xảy ra khi xóa sản phẩm");
    console.error(err);
    res.json({ success: false });
  }
};
module.exports.updateProductCart = async (req, res) => {
  const quantity = req.body.quantity;
  const id = req.body.id;
  const cartId = req.cookies.cartId;

  try {
    await Cart.updateOne(
      {
        _id: cartId,
        "products.product_id": id,
      },
      {
        $set: {
          "products.$.quantity": quantity,
        },
      }
    );
    req.flash("success", "Cập nhật thành công");
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.json({ success: false });
  }
};
