const express = require("express");

const route = express.Router();

const controller = require("../../controllers/admin/logout.controller");

///
route.get("/", controller.logout);

module.exports = route;
