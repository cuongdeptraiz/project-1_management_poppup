const mongoose = require("mongoose");
const random = require("../helpers/random");
//
let chatSchema = new mongoose.Schema(
  {
    user_id: String,
    room_chat_id: String,
    content: String,
    image: Array,
    delete: {
      type: String,
      default: false,
    },
    deleteAt: Date,
  },
  {
    timestamps: true,
  }
);

const Chat = mongoose.model("Chat", chatSchema, "chat");

module.exports = Chat;
