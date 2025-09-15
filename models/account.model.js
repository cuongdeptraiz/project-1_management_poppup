const mongoose = require("mongoose");
const random = require("../helpers/random");
//
let accountSchema = new mongoose.Schema(
  {
    avatar: {
      type: String,
    },
    full_name: String,
    email: String,
    password: String,
    phone: String,
    token: {
      type: String,
      default: random.generateRandomString(20),
    },
    role_id: String,
    trang_thai: String,
    delete: {
      type: String,
      default: "false",
    },
  },
  {
    timestamps: true,
  }
);

const Account = mongoose.model("Account", accountSchema, "accounts");

module.exports = Account;
