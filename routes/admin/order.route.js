const express = require("express");

const route = express.Router();

const controller = require("../../controllers/admin/order.controller");

//

route.get("/", controller.order);

route.patch("/GetItemInfo/:id", controller.GetItemInfo);

route.patch("/change_status/:id", controller.change_status);

route.delete("/delete/:id", controller.delete);

route.get("/trash", controller.trash);

route.patch("/update_trash/:id", controller.update_trash);

route.delete("/delete_trash/:id", controller.delete_trash);

module.exports = route;
