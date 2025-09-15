const mongoose = require("mongoose");

const slug = require("mongoose-slug-updater");

mongoose.plugin(slug);
//
let categorySchema = new mongoose.Schema(
  {
    hinh_anh: String,
    ten_danh_muc: String,
    danh_muc_cha: {
      type: String,
      default: "",
    },
    mo_ta: String,
    trang_thai: String,
    delete: {
      type: String,
      default: false,
    },
    slug: { type: String, slug: "ten_danh_muc", unique: true },
  },
  {
    timestamps: true,
  }
);

const Category = mongoose.model("Category", categorySchema, "categorys");

module.exports = Category;
