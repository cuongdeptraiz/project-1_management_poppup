const mongoose = require("mongoose");
//
let orderSchema = new mongoose.Schema(
  {
    user_id: String,
    cart_id: String,
    userInfo: {
      fullName: String,
      phone: Number,
      address: String,
    },
    products: [
      {
        product_id: String,
        price: Number,
        giam_gia: Number,
        quantity: Number,
      },
    ],
    status: {
      type: String,
      default: "wait",
    },
    delete: {
      type: String,
      default: false,
    },
    deteteAt: Date,
  },
  {
    timestamps: true,
  }
);

const Order = mongoose.model("Order", orderSchema, "orders");

module.exports = Order;
