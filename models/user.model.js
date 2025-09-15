const mongoose = require("mongoose");
const random = require("../helpers/random");
//
let userSchema = new mongoose.Schema(
  {
    full_name: String,
    email: String,
    password: String,
    tokenUser: {
      type: String,
      default: random.generateRandomString(20),
    },
    delete: {
      type: String,
      default: "false",
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("User", userSchema, "users");

module.exports = User;
