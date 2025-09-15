const mongoose = require("mongoose");
const random = require("../helpers/random");
//
let forgotPasswordSchema = new mongoose.Schema(
  {
    email: String,
    otp: String,
    expireAt: {
      type: Date,
      expires: 1800,
    },
  },
  {
    timestamps: true,
  }
);

const forgotPassword = mongoose.model(
  "forgotPassword",
  forgotPasswordSchema,
  "forgotPassword"
);

module.exports = forgotPassword;
