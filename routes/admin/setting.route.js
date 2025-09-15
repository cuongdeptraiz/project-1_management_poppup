const express = require("express");

const route = express.Router();

const controller = require("../../controllers/admin/setting.controller");

route.get("/general", controller.general);

module.exports = route;
