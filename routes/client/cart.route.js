const express = require("express");

const route = express.Router();

const controller = require("../../controllers/client/cart.controller");

//
route.post("/", controller.cart);

route.post("/add/:productId", controller.addProductCart);

route.post("/delete", controller.deleteProductCart);

route.post("/update", controller.updateProductCart);

module.exports = route;
