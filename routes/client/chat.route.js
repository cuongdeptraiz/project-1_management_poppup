const express = require("express");

const route = express.Router();

const controller = require("../../controllers/client/chat.controller");

route.post("/", controller.chat);

module.exports = route;
