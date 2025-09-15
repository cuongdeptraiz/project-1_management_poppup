const express = require("express");

const multer = require("multer");

const route = express.Router();

const controller = require("../../controllers/admin/products.controller");

const storageMulter = require("../../helpers/storageMulter");

const productMiddleware = require("../../middlewares/admin/product.middleware");

const upload = multer({ storage: storageMulter() });
//
route.get("/", controller.products);

route.patch("/change_status/:status/:id", controller.changeStatus);

route.patch("/change_multi", controller.changeMulti);

route.delete("/delete/:id", controller.deleteItem);

route.get("/create", controller.create);

route.post(
  "/create",
  upload.single("hinh_anh"),
  productMiddleware.requireProduct,
  controller.createItem
);

route.get("/trash", controller.trash);

route.patch("/update/:id", controller.updateItem);

route.delete("/delete_permanently/:id", controller.delete_permanently);

route.patch("/GetItemUpdate/:id", controller.GetItemUpdate);

route.patch(
  "/updateItemProduct",
  upload.single("hinh_anh"),
  controller.updateItemProduct
);

route.patch("/GetItemInfo/:id", controller.GetItemInfo);

module.exports = route;
