const express = require("express");

const multer = require("multer");

const route = express.Router();

const controller = require("../../controllers/admin/category.controller");

const storageMulter = require("../../helpers/storageMulter");

const upload = multer({ storage: storageMulter() });
//
route.get("/", controller.category);

route.get("/create", controller.create);

route.post("/create", upload.single("hinh_anh"), controller.createCategory);

route.patch("/change_status/:status/:id", controller.changeStatus);

route.delete("/delete/:id", controller.delete);

route.patch("/update/:id", controller.update);

route.patch(
  "/updateCategory",
  upload.single("hinh_anh"),
  controller.updateCategory
);

module.exports = route;
