const mongoose = require("mongoose");
//
let roleSchema = new mongoose.Schema(
  {
    tieu_de: String,
    mo_ta: String,
    quyen: {
      type: Array,
      default: [],
    },
    delete: {
      type: String,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Role = mongoose.model("Role", roleSchema, "roles");

module.exports = Role;
