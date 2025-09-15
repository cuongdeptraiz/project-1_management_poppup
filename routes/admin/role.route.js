const express = require("express");

const route = express.Router();

const controller = require("../../controllers/admin/role.controller");

route.get("/", controller.role);

route.get("/create", controller.create);

route.post("/createItem", controller.createItem);

route.patch("/update/:id", controller.update);

route.patch("/updateItem", controller.updateItem);

route.get("/permission", controller.permission);

route.patch("/permission", controller.updatePermission);

module.exports = route;
