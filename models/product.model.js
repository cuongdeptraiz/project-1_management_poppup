const mongoose = require("mongoose");

const slug = require("mongoose-slug-updater");

mongoose.plugin(slug);
//
let productSchema = new mongoose.Schema(
  {
    hinh_anh: String,
    ten_san_pham: String,
    danh_muc: {
      type: String,
      default: "",
    },
    mo_ta: String,
    giam_gia: Number,
    gia: Number,
    so_luong: Number,
    trang_thai: String,
    delete: {
      type: String,
      default: false,
    },
    createBy: {
      account_id: String,
      createTime: {
        type: Date,
        default: Date.now,
      },
    },
    slug: { type: String, slug: "ten_san_pham", unique: true },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema, "products");

module.exports = Product;
