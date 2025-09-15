const mongoose = require("mongoose");

let staffSchema = new mongoose.Schema({
  stt: Number,
  ten: String,
  ngaysinh: Date,
  sdt: Number,
  quequan: String,
  chucvu: String,
  trangthai: String,
});

const Staff = mongoose.model("Staff", staffSchema, "staffs");

module.exports = Staff;
